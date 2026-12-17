#!/usr/bin/env python3
"""
Check a week content file before publishing it.

    python3 tools/check_week.py content/python-intro/week-03.js
    python3 tools/check_week.py content/python-intro/*.js     (several files)

It does three things:
  1. STRUCTURE  required fields exist, plans add up to 60 minutes in
                5-minute steps, and every plan block has content.
  2. CODE       runs every Python snippet the same way the live editor does
                (input() echoes the answer, tracebacks name the file
                main.py) and compares the result with the recorded output.
  3. STYLE      scans student-facing text for common WRITING_STYLE.md
                problems: contractions, idioms, and the "X is not Y" pattern.

Needs Node.js (to read the week file) and Python 3.12 (the version the
live editor uses). Exit code 1 means at least one ERROR was found.
"""
import json
import os
import re
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))

# --------------------------------------------------------------------------
# Running code exactly like assets/editor.js does in the browser
# --------------------------------------------------------------------------

RUNNER = r'''
import sys, os, json, traceback, linecache, builtins
spec = json.loads(sys.stdin.read())
answers = list(spec["inputs"])
def _input(message=""):
    message = str(message)
    print(message, end="")
    if not answers:
        print()
        raise EOFError("The program asked for input, but no answer was given. Type the answer in the Input box, then run the code again.")
    value = answers.pop(0)
    print(value)
    return value
builtins.input = _input
source = spec["source"]
filename = spec["filename"]
if not source.endswith("\n"):
    source += "\n"
linecache.cache[filename] = (len(source), None, source.splitlines(True), filename)
sys.stderr = sys.stdout   # one combined stream, in order, like the editor's output box
try:
    code = compile(source, filename, "exec")
except SyntaxError as error:
    traceback.print_exception(type(error), error, None)
else:
    try:
        exec(code, {"__name__": "__main__", "__file__": filename, "__builtins__": builtins})
    except BaseException as error:
        report = traceback.TracebackException(type(error), error, error.__traceback__)
        report.stack = traceback.StackSummary.from_list([f for f in report.stack if f.filename == filename])
        print("".join(report.format()), end="")
'''


def run_python(source, inputs="", files=None):
    """Runs source in a fresh folder (like the editor's /home/student/project)."""
    answers = [a for i, a in enumerate(inputs.split("\n")) if a != "" or i < len(inputs.split("\n")) - 1] if inputs else []
    with tempfile.TemporaryDirectory() as home:
        cwd = os.path.join(home, "project")
        os.makedirs(cwd)
        for rel, content in (files or {}).items():
            path = os.path.normpath(os.path.join(cwd, rel))
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, "w", encoding="utf-8", newline="") as f:
                f.write(content)
        spec = json.dumps({"source": source, "inputs": answers, "filename": "main.py"})
        r = subprocess.run([sys.executable, "-I", "-c", RUNNER], input=spec, capture_output=True, text=True, cwd=cwd, timeout=20)
        return r.stdout + r.stderr


def norm(text):
    return "\n".join(line.rstrip() for line in str(text).strip("\n").split("\n"))


# --------------------------------------------------------------------------
# Style checks (student-facing text only)
# --------------------------------------------------------------------------

CODE_FIELDS = {"run", "code", "output", "traceback", "fix", "input", "inputs", "testInput", "sampleInput", "fixInput", "expectedOutput",
               "sampleOutput", "files", "tree", "cwd", "lang", "id", "plans", "course", "environment"}

CONTRACTION = re.compile(r"\b(?:\w+n['’]t|it['’]s|that['’]s|there['’]s|what['’]s|here['’]s|let['’]s|you['’](?:re|ll|ve|d)|we['’](?:re|ll|ve|d)|they['’](?:re|ll|ve|d)|i['’](?:m|ll|ve|d))\b", re.I)
IDIOMS = ["reach for", "pays off", "pay off", "under the hood", "boils down", "the whole point", "the whole trick",
          "figure out", "come up with", "pick up", "get at", "wave through", "earns its", "workhorse", "voodoo",
          "squint", "go digging", "3am", "11pm", "kaggle", "hello world of"]
NOT_IS = re.compile(r"\bis not [^.]{1,60}\.\s+It is\b", re.I)


def strip_html(s):
    s = re.sub(r"<code>.*?</code>", "CODE", s)
    s = re.sub(r"<kbd>.*?</kbd>", "KEY", s)
    return re.sub(r"<[^>]+>", "", s)


def walk_text(node, path=""):
    if isinstance(node, dict):
        for k, v in node.items():
            if k in CODE_FIELDS:
                continue
            yield from walk_text(v, f"{path}.{k}" if path else k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            yield from walk_text(v, f"{path}[{i}]")
    elif isinstance(node, str):
        yield path, node


def style_issues(week):
    issues = []
    for path, text in walk_text(week):
        plain = strip_html(text)
        # Quoted error messages and code-like text are allowed to keep contractions.
        unquoted = re.sub(r"\"[^\"]*\"|'[^']*'", "", plain) if plain.count('"') >= 2 else plain
        m = CONTRACTION.search(unquoted)
        if m and "CODE" not in unquoted[max(0, m.start() - 6):m.end() + 6]:
            issues.append((path, f'contraction "{m.group(0)}"', plain))
        low = plain.lower()
        for idiom in IDIOMS:
            if idiom in low:
                issues.append((path, f'idiom or phrasal verb "{idiom}"', plain))
        if NOT_IS.search(plain):
            issues.append((path, '"X is not Y. It is Z." pattern', plain))
        if plain.count("—") > 1:
            issues.append((path, "more than one em dash in one text", plain))
    return issues


# --------------------------------------------------------------------------
# Checks
# --------------------------------------------------------------------------

def load_week(path):
    js = (
        "global.CTD={registerWeek:(d)=>{process.stdout.write(JSON.stringify(d));}};"
        "require(require('path').resolve(process.argv[1]));"
    )
    r = subprocess.run(["node", "-e", js, path], capture_output=True, text=True)
    if r.returncode != 0 or not r.stdout:
        raise SystemExit(f"Could not load {path}:\n{r.stderr}")
    return json.loads(r.stdout)


class Report:
    def __init__(self):
        self.errors = 0
        self.warnings = 0

    def error(self, where, msg, detail=None):
        self.errors += 1
        print(f"  ERROR  {where}: {msg}")
        if detail:
            print(indent(detail))

    def warn(self, where, msg, detail=None):
        self.warnings += 1
        print(f"  WARN   {where}: {msg}")
        if detail:
            print(indent(detail))

    def ok(self, where, msg):
        print(f"  ok     {where}: {msg}")


def indent(text, n=11):
    return "\n".join(" " * n + line for line in str(text).split("\n"))


def is_py(item):
    """True when the checker should run this code (Python, and not run: false)."""
    return item.get("lang") in (None, "python") and item.get("run", True) is not False


def compare(rep, where, expected, actual, kind="output"):
    if norm(expected) == norm(actual):
        rep.ok(where, f"{kind} matches")
    else:
        rep.error(where, f"{kind} does not match Python 3.12", f"--- recorded ---\n{norm(expected)}\n--- actual ---\n{norm(actual)}")


def check_structure(rep, w):
    for field in ["course", "week", "title", "objectives", "beforeNextSession", "plans", "slides"]:
        if field not in w:
            rep.error("structure", f"missing field '{field}'")
    sections = {s.get("id") for s in w.get("slides", [])}
    content = {"predict": "predict", "errorDetective": "errorDetective", "aiReview": "aiReview",
               "bugClinic": "bugClinic", "standup": "standup"}
    for phase in ["early", "mid", "late"]:
        plan = w.get("plans", {}).get(phase)
        if not plan:
            rep.error(f"plans.{phase}", "missing")
            continue
        total = sum(m for _, m in plan)
        if total != 60:
            rep.error(f"plans.{phase}", f"adds up to {total} minutes, not 60")
        for block, m in plan:
            if m % 5:
                rep.error(f"plans.{phase}", f"{block} is {m} minutes; use 5-minute steps")
            if block.startswith("teach-") and block[6:] not in sections:
                rep.error(f"plans.{phase}", f"{block} has no slide section with id '{block[6:]}'")
            elif block in content and not w.get(content[block]):
                rep.error(f"plans.{phase}", f"{block} is in the plan, but the week has no '{content[block]}' content")
            elif not block.startswith("teach-") and block not in content and block not in ("checkin", "wrapup"):
                rep.error(f"plans.{phase}", f"unknown block '{block}'")
        teach = sum(m for b, m in plan if b.startswith("teach-"))
        rep.ok(f"plans.{phase}", f"{total} min, {teach} min teaching ({round(100 * teach / max(total, 1))}%)")


def check_code(rep, w):
    for s_i, sec in enumerate(w.get("slides", [])):
        for i, slide in enumerate(sec.get("slides", [])):
            where = f"slides[{sec.get('id')}][{i}] {slide.get('title', '')!r}"
            if not slide.get("title"):
                rep.error(where, "slide has no title")
            if slide.get("code") and is_py(slide):
                out = run_python(slide["code"], slide.get("inputs", ""), slide.get("files"))
                if "Traceback (most recent call last)" in out or re.search(r"^\w+Error:", out, re.M):
                    rep.warn(where, "starter code ends with an error (fine only if the slide is about that error)", out)
                else:
                    rep.ok(where, "runs")
                if "expectedOutput" in slide:
                    compare(rep, where, slide["expectedOutput"], out)
            if slide.get("terminal") and not isinstance(slide["terminal"].get("tree"), dict):
                rep.error(where, "terminal.tree must be an object")

    for i, item in enumerate(w.get("predict", []) or []):
        where = f"predict[{i}] {item.get('title', '')!r}"
        for f in ["title", "concept", "code", "output", "explain"]:
            if f not in item:
                rep.error(where, f"missing '{f}'")
        if is_py(item) and "code" in item:
            compare(rep, where, item.get("output", ""), run_python(item["code"], item.get("input", ""), item.get("files")))
        elif not is_py(item):
            rep.warn(where, f"lang={item.get('lang')} / run={item.get('run', True)}: not run automatically; check the output by hand")

    for i, item in enumerate(w.get("errorDetective", []) or []):
        where = f"errorDetective[{i}] {item.get('title', '')!r}"
        for f in ["title", "code", "traceback", "where", "what", "why", "fix", "takeaway"]:
            if f not in item:
                rep.error(where, f"missing '{f}'")
        if not is_py(item):
            rep.warn(where, f"lang={item.get('lang')}: not run automatically; check the output by hand")
            continue
        if "code" in item:
            # The recorded traceback may leave out input() prompts printed before it,
            # so it only has to match the END of the real output.
            actual = norm(run_python(item["code"], item.get("input", ""), item.get("files")))
            expected = norm(item.get("traceback", ""))
            if actual.endswith(expected):
                rep.ok(where, "traceback/output matches")
            else:
                rep.error(where, "traceback/output does not match Python 3.12",
                          f"--- recorded ---\n{expected}\n--- actual ---\n{actual}")
        if "fix" in item:
            fixed = run_python(item["fix"], item.get("fixInput", item.get("input", "")), item.get("files"))
            if "EOFError: The program asked for input" in fixed:
                rep.warn(where, "the fix needs more input() answers; add a 'fixInput' field to check it", fixed)
            elif "Traceback (most recent call last)" in fixed or re.search(r"^\w+Error:", fixed, re.M):
                rep.error(where, "the fix still raises an error", fixed)
            else:
                rep.ok(where, "fix runs")

    for i, item in enumerate(w.get("aiReview", []) or []):
        where = f"aiReview[{i}] {item.get('title', '')!r}"
        for f in ["title", "section", "request", "requirements", "code", "sampleOutput", "issues", "strengths", "followUp"]:
            if f not in item:
                rep.error(where, f"missing '{f}'")
        if not is_py(item):
            continue
        if "sampleInput" in item:
            out = run_python(item["code"], item["sampleInput"], item.get("files"))
            compare(rep, where, item.get("sampleOutput", ""), out, "sample run")
        else:
            out = run_python(item["code"], item.get("testInput", ""), item.get("files"))
            missing = [ln for ln in norm(item.get("sampleOutput", "")).split("\n") if ln.strip() and ln.strip() not in out]
            if "Traceback" in out and "sampleInput" not in item and not item.get("testInput"):
                rep.error(where, "the AI's code raises an error with no input; AI Review code should run", out)
            elif missing and not item.get("testInput"):
                rep.warn(where, "some sample-output lines did not appear in a test run; add sampleInput to check it exactly", "\n".join(missing))
            else:
                rep.ok(where, "runs")
        for j, iss in enumerate(item.get("issues", [])):
            n_lines = len(item.get("code", "").split("\n"))
            bad = [ln for ln in iss.get("lines", []) if not (1 <= ln <= n_lines)]
            if bad:
                rep.error(f"{where} issue {j + 1}", f"line numbers {bad} are outside the code (1–{n_lines})")


def main(paths):
    total_errors = 0
    for path in paths:
        print(f"\n=== {path}")
        w = load_week(path)
        rep = Report()
        check_structure(rep, w)
        check_code(rep, w)
        for where, msg, text in style_issues(w):
            rep.warn(f"style {where}", msg, text[:200])
        print(f"--- {rep.errors} error(s), {rep.warnings} warning(s)")
        total_errors += rep.errors
    sys.exit(1 if total_errors else 0)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    main(sys.argv[1:])

/*
  Live Python editor
  ------------------
  CTD.mountEditor(element, source) turns an element into an editor with
  Run and Reset buttons. Code runs in real Python 3.12 inside the browser
  (Pyodide), so nothing is installed and nothing is sent to a server.

  - Python downloads (about 10 MB) the first time any editor appears on a
    page, and the browser caches it after that.
  - input() reads answers from the editor's Input box, one line per call.
    If the box runs out of answers, the browser's pop-up box asks instead.
  - Errors print a normal Python traceback, with the file called main.py.
  - Ctrl+Enter (or Cmd+Enter) runs the code.

  Requires CodeMirror 5 (loaded in activity.html).
*/
(function () {
  "use strict";
  const CTD = window.CTD;
  const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

  /* ---------------------------------------------------------------- */
  /* Python runtime (one per page, loaded on demand)                   */
  /* ---------------------------------------------------------------- */

  const SETUP = [
    "import sys, traceback, linecache, builtins",
    "import js",
    "",
    "def _ctd_input(message=''):",
    "    message = str(message)",
    "    print(message, end='')",
    "    value = js.CTD.nextInput(message)",
    "    if value is None:",
    "        print()",
    "        raise EOFError('The program asked for input, but no answer was given. Type the answer in the Input box, then run the code again.')",
    "    value = str(value)",
    "    print(value)",
    "    return value",
    "",
    "builtins.input = _ctd_input",
    "",
    "def _ctd_run(source):",
    "    if not source.endswith('\\n'):",
    "        source += '\\n'  # without this, error markers (^^^) shift one space",
    "    linecache.cache['main.py'] = (len(source), None, source.splitlines(True), 'main.py')",
    "    try:",
    "        code = compile(source, 'main.py', 'exec')",
    "    except SyntaxError as error:",
    "        traceback.print_exception(type(error), error, None)",
    "        return",
    "    namespace = {'__name__': '__main__', '__builtins__': builtins}",
    "    try:",
    "        exec(code, namespace)",
    "    except BaseException as error:",
    "        # Keep only the student's own lines (main.py) in the traceback.",
    "        report = traceback.TracebackException(type(error), error, error.__traceback__)",
    "        report.stack = traceback.StackSummary.from_list([f for f in report.stack if f.filename == 'main.py'])",
    "        print(''.join(report.format()), end='', file=sys.stderr)",
    "    finally:",
    "        sys.stdout.flush()",
    "        sys.stderr.flush()"
  ].join("\n");

  let pyPromise = null;
  let sink = null;        // the output function of the editor that is running now
  let inputQueue = [];    // answers for input(), from the running editor's Input box

  // Called from Python's input(). Returns the next answer, or null if there is none.
  CTD.nextInput = (message) => {
    if (inputQueue.length) return inputQueue.shift();
    try {
      const v = window.prompt(message);
      if (v !== null && v !== undefined) return v;
    } catch (e) { /* some embedded browsers do not support prompt() */ }
    return null;
  };

  const decoder = new TextDecoder();

  CTD.python = () => {
    if (pyPromise) return pyPromise;
    pyPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = PYODIDE_URL + "pyodide.js";
      s.onload = resolve;
      s.onerror = () => reject(new Error("Python could not load. Check the internet connection and reload the page."));
      document.head.appendChild(s);
    })
      .then(() => window.loadPyodide({ indexURL: PYODIDE_URL }))
      .then((py) => {
        // Unbuffered: partial lines (such as an input() question) appear right away
        // and never carry over into the next run.
        py.setStdout({ write: (buf) => { if (sink) sink(decoder.decode(buf), "out"); return buf.length; } });
        py.setStderr({ write: (buf) => { if (sink) sink(decoder.decode(buf), "err"); return buf.length; } });
        py.runPython(SETUP);
        return py;
      })
      .catch((err) => { pyPromise = null; throw err; });
    return pyPromise;
  };

  /* ---------------------------------------------------------------- */
  /* Editor                                                            */
  /* ---------------------------------------------------------------- */

  /*
    options.title   label in the editor's top bar
    options.inputs  answers for input(), one per line (pre-fills the Input box)
  */
  CTD.mountEditor = (host, source, options) => {
    const o = Object.assign({ title: "Live Python", inputs: "" }, options);
    if (!window.CodeMirror) {
      host.innerHTML = CTD.code(source, { label: "Code" });
      return null;
    }
    const usesInput = (src) => /\binput\s*\(/.test(src);
    host.classList.add("editor");
    host.innerHTML =
      '<div class="editor-shell">' +
        '<div class="editor-bar">' +
          '<span class="editor-title">' + CTD.esc(o.title) + "</span>" +
          '<button type="button" class="editor-btn editor-reset" title="Go back to the original code">Reset</button>' +
          '<button type="button" class="editor-btn editor-run" title="Run (Ctrl+Enter)">Run ▶</button>' +
        "</div>" +
        '<div class="editor-cm"></div>' +
        '<label class="editor-input"><span>Input<small>What the user types, one answer per line</small></span>' +
          '<textarea rows="2" spellcheck="false" placeholder="Type the answers here"></textarea></label>' +
      "</div>" +
      '<div class="editor-out"><pre class="terminal"><code></code></pre></div>' +
      '<p class="editor-hint">Press Run or Ctrl+Enter.</p>';

    const out = CTD.$(".editor-out code", host);
    const runBtn = CTD.$(".editor-run", host);
    const inputRow = CTD.$(".editor-input", host);
    const inputBox = CTD.$(".editor-input textarea", host);
    inputBox.value = o.inputs;
    const showInput = () => inputRow.classList.toggle("is-hidden", !usesInput(cm.getValue()));
    const cm = window.CodeMirror(CTD.$(".editor-cm", host), {
      value: source,
      mode: "python",
      lineNumbers: true,
      indentUnit: 4,
      tabSize: 4,
      matchBrackets: true,
      viewportMargin: Infinity,
      extraKeys: {
        "Ctrl-Enter": () => run(),
        "Cmd-Enter": () => run(),
        Tab: (c) => c.replaceSelection("    ")
      }
    });

    cm.on("change", showInput);
    showInput();

    // Output arrives in chunks (not always whole lines), so append text as-is.
    const write = (text, kind) => {
      const span = document.createElement("span");
      if (kind === "err") span.className = "out-err";
      if (kind === "info") span.className = "out-info";
      span.textContent = text;
      out.appendChild(span);
    };
    const note = (text) => write(text + "\n", "info");
    const clear = () => { out.textContent = ""; };

    clear();
    note("Output appears here.");

    function run() {
      clear();
      runBtn.disabled = true;
      let loadingNote = false;
      const ready = CTD.python();
      // Only mention the download if Python is not ready almost immediately.
      const t = setTimeout(() => { loadingNote = true; note("Starting Python. The first run takes a few seconds…"); }, 150);
      ready
        .then((py) => {
          clearTimeout(t);
          if (loadingNote) clear();
          inputQueue = inputBox.value.split("\n").filter((line, i, all) => line !== "" || i < all.length - 1);
          sink = write;
          py.globals.get("_ctd_run")(cm.getValue());
          if (!out.textContent) note("(The program finished without printing anything.)");
        })
        .catch((err) => { clearTimeout(t); clear(); write(err.message || String(err), "err"); })
        .finally(() => { sink = null; inputQueue = []; runBtn.disabled = false; });
    }

    runBtn.addEventListener("click", run);
    CTD.$(".editor-reset", host).addEventListener("click", () => {
      cm.setValue(source);
      inputBox.value = o.inputs;
      clear();
      note("Output appears here.");
    });

    // Start downloading Python in the background so the first Run is fast.
    setTimeout(() => CTD.python().catch(() => {}), 300);
    setTimeout(() => cm.refresh(), 0);
    return cm;
  };

  /* ---------------------------------------------------------------- */
  /* "Edit and run" buttons for static code blocks                     */
  /* ---------------------------------------------------------------- */

  // Returns a button that swaps the static code block with id `preId`
  // for a live editor containing the same code.
  // `inputs` pre-fills the editor's Input box (answers for input(), one per line).
  CTD.editButton = (preId, label, inputs) =>
    '<button type="button" class="btn btn-ghost btn-sm" data-live="' + preId + '" data-inputs="' + CTD.esc(inputs || "") + '">' + CTD.esc(label || "Open in the live editor") + "</button>";

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-live]");
    if (!btn) return;
    const fig = document.querySelector('figure[data-for="' + btn.dataset.live + '"]');
    if (!fig) return;
    const host = document.createElement("div");
    fig.replaceWith(host);
    CTD.mountEditor(host, fig.dataset.src, { inputs: btn.dataset.inputs || "" });
    btn.remove();
  });
})();

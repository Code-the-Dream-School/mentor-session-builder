/*
  Practice terminal
  -----------------
  CTD.mountTerminal(element, options) shows a pretend command line with a
  small folder tree beside it. Nothing touches anyone's real computer.

  Supported commands (the ones taught in Week 2):
    pwd, ls [-a] [-l] [path], cd [path], mkdir [-p] path..., touch file...,
    cat file, echo text, clear, python file.py (or python3), help
  Paths: absolute (/Users/student/...), relative, ~, ., .., and cd -.
  Tab completes file and folder names. Up and Down arrows repeat commands.

  options.tree   nested object: a string value is a file (its contents),
                 an object value is a folder. The tree starts at the
                 student's home folder.
  options.cwd    starting folder, for example "~" or "~/python_class"
  options.user   name in the home path (default "student")

  `python file.py` really runs the file with Python (Pyodide), using
  CTD.runPython from editor.js.
*/
(function () {
  "use strict";
  const CTD = window.CTD;

  CTD.mountTerminal = (host, options) => {
    const o = Object.assign({ tree: {}, cwd: "~", user: "student" }, options);
    const HOME = "/Users/" + o.user;
    let fs, cwd, prevDir, history = [], histPos = 0, busy = false;

    function reset() {
      fs = { type: "dir", children: build(JSON.parse(JSON.stringify(o.tree))) };
    }

    function build(tree) {
      const children = {};
      Object.entries(tree).forEach(([name, val]) => {
        children[name] = typeof val === "string" ? { type: "file", content: val } : { type: "dir", children: build(val) };
      });
      return children;
    }

    // The tree in options is the home folder. Real paths start at "/".
    function rootNode() {
      return { type: "dir", children: { Users: { type: "dir", children: { [o.user]: fs } } } };
    }
    let root;

    /* ---------------- paths ---------------- */

    function expand(path) {
      if (path === "~") return HOME;
      if (path.startsWith("~/")) return HOME + path.slice(1);
      return path;
    }
    function normalize(path) {
      const abs = expand(path).startsWith("/") ? expand(path) : cwd + "/" + expand(path);
      const parts = [];
      abs.split("/").forEach((p) => {
        if (!p || p === ".") return;
        if (p === "..") parts.pop();
        else parts.push(p);
      });
      return "/" + parts.join("/");
    }
    function lookup(abs) {
      let node = root;
      for (const p of abs.split("/").filter(Boolean)) {
        if (!node || node.type !== "dir" || !node.children[p]) return null;
        node = node.children[p];
      }
      return node;
    }
    function resolve(path) {
      const abs = normalize(path);
      const node = lookup(abs);
      return node && node.type === "dir" ? abs : null;
    }
    function pretty(abs) {
      if (abs === HOME) return "~";
      if (abs.startsWith(HOME + "/")) return "~" + abs.slice(HOME.length);
      return abs;
    }
    const parentOf = (abs) => abs.slice(0, abs.lastIndexOf("/")) || "/";
    const baseOf = (abs) => abs.slice(abs.lastIndexOf("/") + 1);

    /* ---------------- commands ---------------- */

    const commands = {
      help() {
        return "Commands you can try: pwd, ls, ls -a, ls -l, cd, mkdir, mkdir -p, touch, cat, echo, python file.py, clear\nThis is a practice terminal. It does not change anything on your computer.";
      },
      pwd() { return cwd; },
      echo(args) { return args.join(" "); },
      // Remove earlier output but keep the line where the user types.
      clear() { Array.from(screen.childNodes).forEach((n) => { if (n !== inputLine) n.remove(); }); return null; },
      ls(args) {
        const flags = args.filter((a) => a.startsWith("-")).join("");
        const paths = args.filter((a) => !a.startsWith("-"));
        const all = flags.includes("a"), long = flags.includes("l");
        const target = paths[0] || ".";
        const abs = normalize(target);
        const node = lookup(abs);
        if (!node) return { err: "ls: " + target + ": No such file or directory" };
        if (node.type === "file") return target;
        let names = Object.keys(node.children).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
        if (!all) names = names.filter((n) => !n.startsWith("."));
        if (all) names = [".", ".."].concat(names);
        if (!names.length) return null;
        if (long) {
          return names.map((n) => {
            const child = n === "." || n === ".." ? { type: "dir" } : node.children[n];
            return (child.type === "dir" ? "drwxr-xr-x  " : "-rw-r--r--  ") + n;
          }).join("\n");
        }
        return names.map((n) => (n !== "." && n !== ".." && node.children[n].type === "dir" ? n + "/" : n)).join("    ");
      },
      cd(args) {
        const target = args[0] === undefined ? "~" : args[0] === "-" ? prevDir : args[0];
        const abs = normalize(target);
        const node = lookup(abs);
        if (!node) return { err: "cd: no such file or directory: " + args[0] };
        if (node.type !== "dir") return { err: "cd: not a directory: " + args[0] };
        prevDir = cwd;
        cwd = abs;
        // Like a real shell, "cd -" prints the folder it moved to.
        return args[0] === "-" ? pretty(abs) : null;
      },
      mkdir(args) {
        const parents = args.includes("-p");
        const names = args.filter((a) => a !== "-p");
        if (!names.length) return { err: "usage: mkdir [-p] directory_name ..." };
        const errs = [];
        names.forEach((name) => {
          const abs = normalize(name);
          const parts = abs.split("/").filter(Boolean);
          let node = root;
          for (let i = 0; i < parts.length; i++) {
            const p = parts[i];
            const last = i === parts.length - 1;
            if (!node.children[p]) {
              if (!last && !parents) { errs.push("mkdir: " + name + ": No such file or directory"); return; }
              node.children[p] = { type: "dir", children: {} };
            } else if (last && !parents) {
              errs.push("mkdir: " + name + ": File exists"); return;
            } else if (node.children[p].type !== "dir") {
              errs.push("mkdir: " + name + ": Not a directory"); return;
            }
            node = node.children[p];
          }
        });
        return errs.length ? { err: errs.join("\n") } : null;
      },
      touch(args) {
        if (!args.length) return { err: "usage: touch file ..." };
        const errs = [];
        args.forEach((name) => {
          const abs = normalize(name);
          const dir = lookup(parentOf(abs));
          if (!dir || dir.type !== "dir") { errs.push("touch: " + name + ": No such file or directory"); return; }
          if (!dir.children[baseOf(abs)]) dir.children[baseOf(abs)] = { type: "file", content: "" };
        });
        return errs.length ? { err: errs.join("\n") } : null;
      },
      cat(args) {
        if (!args.length) return null;
        const node = lookup(normalize(args[0]));
        if (!node) return { err: "cat: " + args[0] + ": No such file or directory" };
        if (node.type === "dir") return { err: "cat: " + args[0] + ": Is a directory" };
        return node.content.replace(/\n$/, "");
      },
      python(args) {
        if (args[0] === "--version" || args[0] === "-V") return "Python 3.12.1";
        if (!args.length) return { err: "This practice terminal cannot open the interactive Python prompt. Run a file instead, for example: python hello.py" };
        const abs = normalize(args[0]);
        const node = lookup(abs);
        if (!node || node.type !== "file") {
          return { err: "python: can't open file '" + abs + "': [Errno 2] No such file or directory" };
        }
        if (!CTD.runPython) return { err: "Python is not available on this page." };
        return {
          async: () => CTD.runPython(node.content, {
            filename: abs,
            cwd,
            write: (text, kind) => print(text, kind === "err" ? "err" : "out", true)
          })
        };
      }
    };
    commands.python3 = commands.python;

    /* ---------------- UI ---------------- */

    host.classList.add("practice-terminal");
    host.innerHTML =
      '<div class="pt-shell">' +
        '<div class="pt-bar"><span class="editor-title">Practice terminal</span>' +
          '<button type="button" class="editor-btn pt-reset" title="Start again with the original folders">Reset</button></div>' +
        '<div class="pt-body">' +
          '<div class="pt-screen" tabindex="0" aria-label="Practice terminal. Type a command and press Enter."></div>' +
        "</div>" +
      "</div>" +
      '<div class="pt-tree-wrap"><p class="code-label"><span>Your folders</span></p><div class="pt-tree"></div></div>' +
      '<p class="editor-hint">Type a command and press Enter. Press Tab to complete a name. Type <code>help</code> to see the commands.</p>';

    const screen = CTD.$(".pt-screen", host);
    const treeEl = CTD.$(".pt-tree", host);

    function promptText() { return o.user + " " + pretty(cwd) + " $ "; }

    function print(text, kind, inline) {
      if (text === null || text === undefined || text === "") return;
      const span = document.createElement("span");
      span.className = kind === "err" ? "pt-err" : kind === "cmd" ? "pt-cmd" : "pt-out";
      span.textContent = inline ? text : text + "\n";
      screen.insertBefore(span, inputLine);
    }

    let inputLine, inputEl;
    function newInputLine() {
      inputLine = document.createElement("div");
      inputLine.className = "pt-line";
      inputLine.innerHTML = '<span class="pt-prompt"></span><input class="pt-input" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Command">';
      CTD.$(".pt-prompt", inputLine).textContent = promptText();
      screen.appendChild(inputLine);
      inputEl = CTD.$(".pt-input", inputLine);
      inputEl.addEventListener("keydown", onKey);
    }

    function onKey(e) {
      if (busy) { e.preventDefault(); return; }
      if (e.key === "Enter") {
        e.preventDefault();
        const line = inputEl.value;
        inputLine.remove();
        const echo = document.createElement("span");
        echo.className = "pt-cmd";
        echo.textContent = promptText() + line + "\n";
        screen.appendChild(echo);
        newInputLine();
        run(line);
      } else if (e.key === "Tab") {
        e.preventDefault();
        complete();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (histPos > 0) { histPos--; inputEl.value = history[histPos]; }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (histPos < history.length) { histPos++; inputEl.value = history[histPos] || ""; }
      }
    }

    function run(line) {
      const trimmed = line.trim();
      if (trimmed) { history.push(trimmed); }
      histPos = history.length;
      if (!trimmed) { paintTree(); focus(); return; }
      const words = split(trimmed);
      const name = words[0], args = words.slice(1);
      const fn = commands[name];
      let res;
      // Same wording as zsh, the default shell on macOS (the prompt and paths imitate a Mac).
      if (!fn) res = { err: "zsh: command not found: " + name };
      else res = fn(args);
      if (res && res.async) {
        busy = true;
        inputLine.classList.add("is-hidden");
        res.async()
          .catch((err) => print(err.message || String(err), "err"))
          .finally(() => {
            // Make sure the prompt starts on a new line after program output.
            const last = inputLine.previousSibling;
            if (last && last.textContent && !last.textContent.endsWith("\n")) print("\n", "out", true);
            busy = false;
            inputLine.classList.remove("is-hidden");
            CTD.$(".pt-prompt", inputLine).textContent = promptText();
            paintTree();
            focus();
          });
        return;
      }
      if (res && res.err) print(res.err, "err");
      else if (typeof res === "string") print(res, "out");
      CTD.$(".pt-prompt", inputLine).textContent = promptText();
      paintTree();
      focus();
    }

    // Splits a command line into words, keeping "quoted text" together.
    function split(line) {
      const out = [];
      line.replace(/"([^"]*)"|'([^']*)'|(\S+)/g, (m, a, b, c) => { out.push(a !== undefined ? a : b !== undefined ? b : c); });
      return out;
    }

    function complete() {
      const value = inputEl.value;
      const m = value.match(/(\S*)$/);
      const word = m ? m[1] : "";
      const slash = word.lastIndexOf("/");
      const dirPart = slash >= 0 ? word.slice(0, slash + 1) : "";
      const stem = slash >= 0 ? word.slice(slash + 1) : word;
      const dir = lookup(normalize(dirPart || "."));
      if (!dir || dir.type !== "dir") return;
      const matches = Object.keys(dir.children).filter((n) => n.startsWith(stem) && (stem.startsWith(".") || !n.startsWith(".")));
      if (matches.length === 1) {
        const n = matches[0];
        const tail = dir.children[n].type === "dir" ? "/" : " ";
        inputEl.value = value.slice(0, value.length - word.length) + dirPart + n + tail;
      } else if (matches.length > 1) {
        print(matches.join("    "), "out");
      }
    }

    function paintTree() {
      const lines = [];
      function walk(node, abs, depth) {
        Object.keys(node.children).sort().forEach((name) => {
          const child = node.children[name];
          const childAbs = abs + "/" + name;
          const here = child.type === "dir" && childAbs === cwd;
          lines.push(
            '<div class="pt-node' + (child.type === "dir" ? " is-dir" : "") + (here ? " is-here" : "") + '" style="padding-left:' + (depth * 1.1 + 0.4) + 'em">' +
              CTD.esc(name) + (child.type === "dir" ? "/" : "") + (here ? '<span class="pt-here">← here</span>' : "") +
            "</div>"
          );
          if (child.type === "dir") walk(child, childAbs, depth + 1);
        });
      }
      lines.push('<div class="pt-node is-dir' + (cwd === HOME ? " is-here" : "") + '">~ (' + CTD.esc(HOME) + ")" + (cwd === HOME ? '<span class="pt-here">← here</span>' : "") + "</div>");
      walk(fs, HOME, 1);
      treeEl.innerHTML = lines.join("");
    }

    function focus() { inputEl.focus({ preventScroll: true }); screen.scrollTop = screen.scrollHeight; }

    function start() {
      reset();
      root = rootNode();
      cwd = resolve(o.cwd) || HOME;
      prevDir = cwd;
      screen.innerHTML = "";
      newInputLine();
      paintTree();
    }

    screen.addEventListener("click", () => inputEl && inputEl.focus({ preventScroll: true }));
    CTD.$(".pt-reset", host).addEventListener("click", () => { start(); focus(); });
    start();
    return { reset: start };
  };
})();

/*
  CTD Mentor Tools — shared core
  ------------------------------
  - Content registration (courses + weeks)
  - Session phases (which plan to suggest for which day)
  - Plan blocks ("predict", "teach-basics", ...)
  - Python syntax highlighting + static code blocks
  - Small helpers (URL params, escaping, timers)

  No build step: every page loads this file with a plain <script> tag, so the
  site works on GitHub Pages and straight from disk.
*/
(function () {
  "use strict";

  const CTD = (window.CTD = window.CTD || {});

  /* ---------------------------------------------------------------- */
  /* Content registration                                              */
  /* ---------------------------------------------------------------- */

  CTD.courses = [];
  CTD.weeks = {};
  CTD.activities = {}; // filled by assets/activities/*.js

  CTD.registerCourses = (list) => { CTD.courses = list; };
  CTD.registerWeek = (data) => { CTD.weeks[data.course + ":" + data.week] = data; };
  CTD.registerActivity = (id, def) => { CTD.activities[id] = Object.assign({ id }, def); };

  CTD.course = (id) => CTD.courses.find((c) => c.id === id);

  CTD.weekFile = (course, week) =>
    "content/" + course + "/week-" + String(week).padStart(2, "0") + ".js";

  // Loads a week's content file with a <script> tag (works over file:// too).
  CTD.loadWeek = (course, week) => {
    const key = course + ":" + week;
    if (CTD.weeks[key]) return Promise.resolve(CTD.weeks[key]);
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = CTD.weekFile(course, week);
      s.onload = () => (CTD.weeks[key] ? resolve(CTD.weeks[key]) : reject(new Error("The week file loaded but did not register: " + s.src)));
      s.onerror = () => reject(new Error("Could not load " + s.src));
      document.head.appendChild(s);
    });
  };

  /* ---------------------------------------------------------------- */
  /* Plan blocks                                                       */
  /* A block id is an activity id, optionally followed by "-<arg>".    */
  /* "teach-basics" = the Teach activity, slide section "basics".      */
  /* ---------------------------------------------------------------- */

  CTD.splitId = (id) => {
    const i = id.indexOf("-");
    return i < 0 ? { type: id, arg: null } : { type: id.slice(0, i), arg: id.slice(i + 1) };
  };

  CTD.blockInfo = (id, week) => {
    const { type, arg } = CTD.splitId(id);
    const a = CTD.activities[type];
    if (!a) return null;
    return {
      id, type, arg, activity: a,
      name: a.blockName ? a.blockName(arg, week) : a.name,
      tagline: a.blockTagline ? a.blockTagline(arg, week) : a.tagline,
      kind: a.kind || "practice",
      // Short label shown above the block name: "Teach", "Practice", "Start", ...
      kindLabel: a.kindLabel || (a.kind === "teach" ? "Teach" : "Practice")
    };
  };

  // Every block a mentor can choose for this week, in menu order.
  CTD.availableBlocks = (week) => {
    const ids = ["checkin"];
    ((week && week.slides) || []).forEach((sec) => ids.push("teach-" + sec.id));
    ids.push("predict", "errorDetective", "aiReview", "standup", "bugClinic", "wrapup");
    // Offer a block only when this week has content for it.
    const needs = { predict: "predict", errorDetective: "errorDetective", aiReview: "aiReview", bugClinic: "bugClinic", standup: "standup" };
    return ids.filter((id) => CTD.blockInfo(id, week) && (!needs[id] || (week && week[needs[id]])));
  };

  /* ---------------------------------------------------------------- */
  /* Session phases                                                    */
  /* Content weeks run Wednesday → Tuesday.                            */
  /* A week file may override any plan with week.plans.{early,mid,late}*/
  /* ---------------------------------------------------------------- */

  CTD.DAYS = [
    { id: "wed", short: "Wed", phase: "early" },
    { id: "thu", short: "Thu", phase: "early" },
    { id: "fri", short: "Fri", phase: "mid" },
    { id: "sat", short: "Sat", phase: "mid" },
    { id: "sun", short: "Sun", phase: "mid" },
    { id: "mon", short: "Mon", phase: "late" },
    { id: "tue", short: "Tue", phase: "late" }
  ];

  CTD.PHASES = {
    early: {
      label: "Start of the week",
      students: "Most students are new to this week's content and have not started the assignment.",
      focus: "Teach the core concepts in short chunks. After each chunk, students practice right away."
    },
    mid: {
      label: "Middle of the week",
      students: "Students have read the lessons and are partway through the assignment.",
      focus: "Review the concepts that cause the most trouble, then move toward the assignment."
    },
    late: {
      label: "End of the week",
      students: "Students are fixing their last bugs and getting ready to submit.",
      focus: "Work on the assignment. Students bring their own code, and the group debugs it together."
    }
  };

  CTD.dayInfo = (dayId) => CTD.DAYS.find((d) => d.id === dayId) || CTD.DAYS[0];

  CTD.defaultPlan = (week, phase) => {
    const plan = (week && week.plans && week.plans[phase]) || [["checkin", 5], ["predict", 25], ["wrapup", 5]];
    return plan.map((b) => b.slice());
  };

  // Plans travel in the URL as "checkin.5,teach-basics.12,..."
  CTD.encodePlan = (plan) => plan.map(([a, m]) => a + "." + m).join(",");
  CTD.decodePlan = (str) =>
    (str || "")
      .split(",")
      .map((p) => p.split("."))
      .filter(([a]) => a)
      .map(([a, m]) => [a, parseInt(m, 10) || 10]);

  /* ---------------------------------------------------------------- */
  /* URL + DOM helpers                                                 */
  /* ---------------------------------------------------------------- */

  CTD.params = () => Object.fromEntries(new URLSearchParams(location.search));

  CTD.url = (page, params) => {
    const q = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== "") q.set(k, v); });
    return page + "?" + q.toString();
  };

  CTD.esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  CTD.$ = (sel, root) => (root || document).querySelector(sel);
  CTD.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  CTD.fail = (root, err) => {
    root.innerHTML = '<div class="error-card"><h2>Something went wrong</h2><p>' + CTD.esc(err.message || err) + "</p></div>";
    console.error(err);
  };

  /* ---------------------------------------------------------------- */
  /* Python syntax highlighting (static code blocks)                   */
  /* ---------------------------------------------------------------- */

  const KEYWORDS = new Set(["and", "or", "not", "if", "elif", "else", "for", "while", "in", "def", "return", "import", "from", "as", "class", "try", "except", "finally", "with", "pass", "break", "continue", "is", "lambda", "None", "True", "False"]);
  const BUILTINS = new Set(["print", "input", "int", "float", "str", "bool", "type", "len", "range", "list", "dict", "set", "tuple", "round", "abs", "min", "max", "sum", "open"]);
  const TOKEN = /(#.*$)|([rRbBfF]{0,2}"(?:[^"\\\n]|\\.)*"?|[rRbBfF]{0,2}'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/gm;

  CTD.highlightLine = (line) => {
    let out = "", last = 0, m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(line))) {
      out += CTD.esc(line.slice(last, m.index));
      const [tok, comment, string, number, word] = m;
      if (comment) out += '<span class="t-com">' + CTD.esc(tok) + "</span>";
      else if (string) out += '<span class="t-str">' + CTD.esc(tok) + "</span>";
      else if (number) out += '<span class="t-num">' + tok + "</span>";
      else if (word && KEYWORDS.has(word)) out += '<span class="t-kw">' + word + "</span>";
      else if (word && BUILTINS.has(word) && line.slice(m.index + word.length).trimStart().startsWith("(")) out += '<span class="t-fn">' + word + "</span>";
      else out += CTD.esc(tok);
      last = m.index + tok.length;
      if (tok.length === 0) TOKEN.lastIndex++;
    }
    return out + CTD.esc(line.slice(last));
  };

  /*
    CTD.code(source, options) → HTML string for a static code block
    options.numbers   show line numbers (default true)
    options.highlight array of 1-based lines to mark
    options.id        id for the <pre> (so lines can be marked later)
    options.label     small caption above the block
    options.lang      "python" (default) is highlighted; anything else ("bash",
                      "text", "json") is shown as plain text
    The source is kept on the <figure> so editor.js can turn the block into
    a live editor (see CTD.editButton).
  */
  CTD.code = (source, options) => {
    const o = Object.assign({ numbers: true, highlight: [], lang: "python" }, options);
    const py = !o.lang || o.lang === "python";
    const lines = String(source).split("\n");
    const body = lines
      .map((l, i) => {
        const n = i + 1;
        const cls = "ln" + (o.highlight.includes(n) ? " is-marked" : "");
        return '<span class="' + cls + '" data-line="' + n + '">' + (o.numbers ? '<span class="ln-no" aria-hidden="true">' + n + "</span>" : "") + '<span class="ln-src">' + ((py ? CTD.highlightLine(l) : CTD.esc(l)) || " ") + "</span></span>";
      })
      .join("");
    return (
      '<figure class="codewrap" data-src="' + CTD.esc(source) + '"' + (o.id ? ' data-for="' + o.id + '"' : "") + ">" +
      (o.label ? '<figcaption class="code-label"><span>' + o.label + "</span></figcaption>" : "") +
      '<pre class="code' + (o.numbers ? " has-numbers" : "") + '"' + (o.id ? ' id="' + o.id + '"' : "") + "><code>" + body + "</code></pre></figure>"
    );
  };

  // Terminal-style output (plain text, no highlighting).
  CTD.terminal = (text, options) => {
    const o = Object.assign({ label: "Output", emphasizeLast: false }, options);
    const lines = String(text).split("\n");
    const body = lines
      .map((l, i) => '<span class="tl' + (o.emphasizeLast && i === lines.length - 1 ? " tl-last" : "") + '">' + (CTD.esc(l) || " ") + "</span>")
      .join("");
    return '<figure class="termwrap"><figcaption class="code-label"><span>' + o.label + '</span></figcaption><pre class="terminal"><code>' + body + "</code></pre></figure>";
  };

  CTD.isPython = (lang) => !lang || lang === "python";
  // True when the code can open in the live editor (Python, and not marked run: false).
  CTD.isRunnable = (item) => CTD.isPython(item.lang) && item.run !== false;

  // Shows data files (for example a CSV the code reads) as labeled blocks.
  CTD.filesBlock = (files) =>
    files && Object.keys(files).length
      ? '<div class="files-block">' + Object.entries(files).map(([path, content]) => CTD.terminal(content.replace(/\n$/, ""), { label: 'File: <span class="file-name">' + CTD.esc(path) + "</span>" })).join("") + "</div>"
      : "";

  CTD.markLines = (preId, lines) => {
    const pre = document.getElementById(preId);
    if (!pre) return;
    CTD.$$(".ln", pre).forEach((el) => el.classList.toggle("is-marked", lines.includes(+el.dataset.line)));
  };

  /* ---------------------------------------------------------------- */
  /* Timers                                                            */
  /* ---------------------------------------------------------------- */

  CTD.fmtTime = (secs) => {
    const s = Math.max(0, Math.round(secs));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };

  // A start/pause countdown attached to `el`. Returns { reset(seconds), destroy() }.
  CTD.countdown = (el, seconds, options) => {
    const o = Object.assign({ label: "" }, options);
    let total = seconds, left = seconds, running = false, tick = null, endAt = 0;

    el.classList.add("countdown");
    el.innerHTML =
      (o.label ? '<span class="cd-label">' + o.label + "</span>" : "") +
      '<span class="cd-time"></span>' +
      '<button type="button" class="cd-btn">Start</button>' +
      '<button type="button" class="cd-reset" aria-label="Reset timer" title="Reset">↺</button>';
    const timeEl = CTD.$(".cd-time", el), btn = CTD.$(".cd-btn", el), resetBtn = CTD.$(".cd-reset", el);

    const paint = () => {
      timeEl.textContent = CTD.fmtTime(left);
      el.classList.toggle("is-running", running);
      el.classList.toggle("is-done", left <= 0);
      btn.textContent = running ? "Pause" : left <= 0 ? "Done" : left < total ? "Resume" : "Start";
      btn.setAttribute("aria-label", btn.textContent + " timer");
    };
    const stop = () => { running = false; clearInterval(tick); paint(); };
    const start = () => {
      if (left <= 0) return;
      running = true;
      endAt = Date.now() + left * 1000;
      tick = setInterval(() => {
        left = (endAt - Date.now()) / 1000;
        if (left <= 0) { left = 0; stop(); }
        paint();
      }, 250);
      paint();
    };
    btn.addEventListener("click", () => (running ? stop() : start()));
    resetBtn.addEventListener("click", () => { stop(); left = total; paint(); });
    paint();

    return {
      reset(sec) { stop(); total = left = sec; paint(); },
      destroy() { stop(); }
    };
  };
})();

/*
  Session Builder (index.html): the only page written for mentors.
  Pick the course, week, and day → get a suggested plan → adjust it → open
  the student screen. The plan lives in the URL, so a mentor can bookmark it.
*/
(function () {
  "use strict";
  const { $, $$, esc } = CTD;
  const root = $("#app");
  const p = CTD.params();

  const state = {
    course: p.course || CTD.courses[0].id,
    week: parseInt(p.week || "1", 10),
    day: p.day || "wed",
    // Older plan links may hold any number of minutes; round them to 5-minute steps.
    plan: p.plan ? CTD.decodePlan(p.plan).map(([id, m]) => [id, Math.max(5, Math.round(m / 5) * 5)]) : null,
    data: null, // the loaded week
    open: null  // index of the block whose "How it runs" is open
  };

  function load() {
    root.innerHTML = '<p class="loading">Loading…</p>';
    CTD.loadWeek(state.course, state.week)
      .then((w) => {
        state.data = w;
        if (!state.plan) state.plan = CTD.defaultPlan(w, CTD.dayInfo(state.day).phase);
        render();
      })
      .catch((err) => CTD.fail(root, err));
  }

  function syncUrl() {
    const url = CTD.url("index.html", { course: state.course, week: state.week, day: state.day, plan: CTD.encodePlan(state.plan) });
    try { history.replaceState(null, "", url); } catch (e) { /* some browsers block this for file:// pages */ }
  }

  function render() {
    const w = state.data;
    const course = CTD.course(state.course);
    const day = CTD.dayInfo(state.day);
    const phase = CTD.PHASES[day.phase];
    const total = state.plan.reduce((s, b) => s + b[1], 0);
    const teachMin = state.plan.reduce((s, b) => s + (CTD.splitId(b[0]).type === "teach" ? b[1] : 0), 0);
    const pct = total ? Math.round((teachMin / total) * 100) : 0;
    const studentUrl = CTD.url("session.html", { course: state.course, week: state.week, day: state.day, plan: CTD.encodePlan(state.plan) });
    const options = CTD.availableBlocks(w);

    root.innerHTML =
      '<section class="panel">' +
        '<h2 class="panel-title"><span class="step-no">1</span> Course and week</h2>' +
        '<div class="row">' +
          '<label class="field"><span>Course</span><select id="course">' +
            CTD.courses.map((c) => '<option value="' + c.id + '"' + (c.id === state.course ? " selected" : "") + ">" + esc(c.name) + "</option>").join("") +
          "</select></label>" +
          '<label class="field"><span>Week</span><select id="week">' +
            course.weeks.map((wk) => '<option value="' + wk.week + '"' + (wk.week === state.week ? " selected" : "") + ">Week " + wk.week + ": " + esc(wk.title) + "</option>").join("") +
          "</select></label>" +
        "</div>" +
      "</section>" +

      '<section class="panel">' +
        '<h2 class="panel-title"><span class="step-no">2</span> When is your session?</h2>' +
        '<p class="hint">Content weeks run from Wednesday to Tuesday, so the day tells you where students are.</p>' +
        '<div class="days" role="radiogroup" aria-label="Session day">' +
          CTD.DAYS.map((d) =>
            '<button type="button" role="radio" class="day' + (d.id === state.day ? " is-on" : "") + '" aria-checked="' + (d.id === state.day) + '" data-day="' + d.id + '">' + d.short + "</button>"
          ).join("") +
        "</div>" +
        '<div class="phase-card">' +
          "<h3>" + phase.label + "</h3>" +
          "<p><strong>Students:</strong> " + phase.students + "</p>" +
          "<p><strong>Suggested focus:</strong> " + phase.focus + "</p>" +
        "</div>" +
      "</section>" +

      '<section class="panel">' +
        '<h2 class="panel-title"><span class="step-no">3</span> Your plan</h2>' +
        '<p class="hint">This is the suggested plan. You can swap blocks, change the times, or reorder them. "Teach" blocks are slides with a live code editor. Open "How it runs" for tips.</p>' +
        '<ol class="blocks">' + state.plan.map((b, i) => blockRow(b, i, options)).join("") + "</ol>" +
        '<div class="plan-foot">' +
          '<label class="field field-inline"><span>Add a block</span><select id="add"><option value="">Choose…</option>' +
            options.map((id) => '<option value="' + id + '">' + esc(label(id)) + "</option>").join("") +
          "</select></label>" +
          '<button type="button" class="link-btn" id="reset">Reset to the suggested plan</button>' +
          '<div class="total"><span>' + total + " of 60 min</span>" +
            '<span class="total-bar"><span style="width:' + Math.min(100, (total / 60) * 100) + '%"></span></span>' +
            (total !== 60 ? '<span class="total-note">' + (total > 60 ? (total - 60) + " min over" : (60 - total) + " min left") + "</span>" : "") +
          "</div>" +
        "</div>" +
        '<p class="split-bar"><span><strong>' + teachMin + " min</strong> teaching (" + pct + "%)</span><span><strong>" + (total - teachMin) + " min</strong> practice and discussion</span></p>" +
      "</section>" +

      '<section class="panel panel-go">' +
        '<div><h2 class="panel-title"><span class="step-no">4</span> Share your screen</h2>' +
        '<p class="hint">Everything on the student screen is written for students. Read the prompt at the bottom of the screen aloud, or ask a student to read it. Press the → key to go to the next step.</p></div>' +
        '<a class="btn btn-primary btn-lg" href="' + studentUrl + '">Open the student screen →</a>' +
      "</section>";

    bind();
    syncUrl();
  }

  function label(id) {
    const b = CTD.blockInfo(id, state.data);
    return (b.kind === "teach" ? "Teach: " : "") + b.name;
  }

  function blockRow(b, i, options) {
    const [id, min] = b;
    const info = CTD.blockInfo(id, state.data);
    if (!info) return "";
    const a = info.activity;
    const isOpen = state.open === i;
    const preview = CTD.url("activity.html", { course: state.course, week: state.week, type: id });
    const sectionList = info.kind === "teach"
      ? (state.data.slides.find((s) => s.id === info.arg) || { slides: [] }).slides.map((s) => esc(s.title)).join(" · ")
      : "";
    return (
      '<li class="block">' +
        '<div class="block-main">' +
          '<span class="block-no">' + (i + 1) + "</span>" +
          '<span class="block-kind' + (info.kind === "teach" ? " is-teach" : "") + '">' + esc(info.kindLabel) + "</span>" +
          '<div class="block-text"><select class="swap" data-i="' + i + '" aria-label="Block ' + (i + 1) + '">' +
            options.map((o) => '<option value="' + o + '"' + (o === id ? " selected" : "") + ">" + esc(label(o)) + "</option>").join("") +
          '</select><span class="block-tag">' + (sectionList || esc(info.tagline)) + "</span></div>" +
          '<div class="mins" role="group" aria-label="Minutes for ' + esc(info.name) + '">' +
            '<button type="button" class="mins-btn" data-i="' + i + '" data-d="-5" aria-label="5 minutes less">−</button>' +
            '<span class="mins-val">' + min + "<small>min</small></span>" +
            '<button type="button" class="mins-btn" data-i="' + i + '" data-d="5" aria-label="5 minutes more">+</button>' +
          "</div>" +
          '<div class="block-actions">' +
            '<button type="button" class="icon-btn" data-move="-1" data-i="' + i + '" aria-label="Move up"' + (i === 0 ? " disabled" : "") + ">↑</button>" +
            '<button type="button" class="icon-btn" data-move="1" data-i="' + i + '" aria-label="Move down"' + (i === state.plan.length - 1 ? " disabled" : "") + ">↓</button>" +
            '<button type="button" class="icon-btn" data-remove="' + i + '" aria-label="Remove">✕</button>' +
          "</div>" +
        "</div>" +
        '<button type="button" class="howto-toggle" data-open="' + i + '" aria-expanded="' + isOpen + '">' + (isOpen ? "▾" : "▸") + " How it runs</button>" +
        (isOpen
          ? '<div class="howto"><p>' + a.mentor.what + "</p><ul>" + a.mentor.tips.map((t) => "<li>" + t + "</li>").join("") + '</ul><a href="' + preview + '" target="_blank" rel="noopener">Preview this block ↗</a></div>'
          : "") +
      "</li>"
    );
  }

  function bind() {
    $("#course").addEventListener("change", (e) => {
      state.course = e.target.value;
      state.week = CTD.course(state.course).weeks[0].week;
      state.plan = null;
      load();
    });
    $("#week").addEventListener("change", (e) => { state.week = parseInt(e.target.value, 10); state.plan = null; load(); });

    $$(".day").forEach((b) => b.addEventListener("click", () => {
      const prevPhase = CTD.dayInfo(state.day).phase;
      state.day = b.dataset.day;
      const phase = CTD.dayInfo(state.day).phase;
      if (phase !== prevPhase) state.plan = CTD.defaultPlan(state.data, phase);
      state.open = null;
      render();
      const btn = $('.day[data-day="' + state.day + '"]');
      if (btn) btn.focus();
    }));

    $$(".swap").forEach((s) => s.addEventListener("change", () => { state.plan[+s.dataset.i][0] = s.value; render(); }));
    $$(".mins-btn").forEach((b) => b.addEventListener("click", () => {
      const blk = state.plan[+b.dataset.i];
      blk[1] = Math.max(5, Math.min(60, blk[1] + +b.dataset.d));
      render();
    }));
    $$("[data-move]").forEach((b) => b.addEventListener("click", () => {
      const i = +b.dataset.i, j = i + +b.dataset.move;
      if (j < 0 || j >= state.plan.length) return;
      [state.plan[i], state.plan[j]] = [state.plan[j], state.plan[i]];
      state.open = null;
      render();
    }));
    $$("[data-remove]").forEach((b) => b.addEventListener("click", () => {
      state.plan.splice(+b.dataset.remove, 1);
      state.open = null;
      render();
    }));
    $$(".howto-toggle").forEach((b) => b.addEventListener("click", () => {
      const i = +b.dataset.open;
      state.open = state.open === i ? null : i;
      render();
      const again = $('.howto-toggle[data-open="' + i + '"]');
      if (again) again.focus();
    }));
    $("#add").addEventListener("change", (e) => {
      const id = e.target.value;
      if (!id) return;
      const wrapIdx = state.plan.findIndex((b) => b[0] === "wrapup");
      const at = wrapIdx === -1 ? state.plan.length : wrapIdx;
      state.plan.splice(at, 0, [id, CTD.blockInfo(id, state.data).activity.minutes]);
      render();
    });
    $("#reset").addEventListener("click", () => {
      state.plan = CTD.defaultPlan(state.data, CTD.dayInfo(state.day).phase);
      state.open = null;
      render();
    });
  }

  load();
})();

/*
  Teach: concept slides with a live Python editor or a practice terminal.
  Each week file lists slide sections in week.slides. A plan block such as
  "teach-basics" shows the section whose id is "basics".

  Slide fields (all optional except title):
    title     slide heading
    points    short explanations, one idea each (HTML allowed)
    table     { head: [...], rows: [[...], ...] } (HTML allowed in cells)
    steps     an ordered list (for procedures)
    note      a small aside under the points
    code      starter code for the live editor; the mentor can change it live
    inputs    answers for input() in the starter code, one per line
    files     data files the code can read: { "notes.txt": "line 1\nline 2" }
    lang      "python" (default). Any other value ("bash", "json", "text")
              shows `code` as a fixed block instead of a live editor.
    run       false = show Python as a fixed, highlighted block (for code that
              cannot run in the browser, such as requests or matplotlib)
    output    for fixed code blocks: the real output, shown under the code
    terminal  a practice terminal instead of an editor:
              { cwd: "~", tree: { "python_class": { "hello.py": "print('hi')" } } }
    ask       a question for students, shown in the prompt bar
    answer    shown after the question (HTML allowed)
*/
CTD.registerActivity("teach", {
  name: "Teach",
  kind: "teach",
  tagline: "Concept slides with a live code editor.",
  itemLabel: "Slide",
  minutes: 10,
  blockName: (arg, week) => {
    const sec = findSection(week, arg);
    return sec ? sec.title : "Teach";
  },
  blockTagline: (arg, week) => {
    const sec = findSection(week, arg);
    if (!sec) return "Concept slides";
    const n = sec.slides.length;
    const live = sec.slides.some((s) => s.terminal) ? " with a practice terminal"
      : sec.slides.some((s) => s.code && CTD.isRunnable(s)) ? " with a live code editor" : "";
    return n + (n === 1 ? " slide" : " slides") + live;
  },
  mentor: {
    what: "Short concept slides. Most slides have a live Python editor or a practice terminal, so you can try students' \"what if…?\" ideas. Each slide ends with a question for students, and the next step shows an answer.",
    tips: [
      "Ask the question on the slide before you reveal the answer. Give students 10 to 20 seconds to think, or ask them to answer in the chat.",
      "Use the editor or terminal for student questions. Ask a student to tell you what to type, then run it together.",
      "Predict before you run. Ask \"What will this print?\" before every Run.",
      "The first Run on a page takes a few seconds while Python downloads. After that, it is instant.",
      "If the editor ever stops working (no internet, for example), the slide text still works on its own."
    ]
  },
  items: (week, ctx) => {
    const sec = findSection(week, ctx.arg);
    if (sec) return sec.slides.map((s) => Object.assign({ section: sec.title }, s));
    return (week.slides || []).flatMap((sec) => sec.slides.map((s) => Object.assign({ section: sec.title }, s)));
  },
  render(slide, ctx) {
    const live = !!slide.code && CTD.isRunnable(slide);
    const fixed = !!slide.code && !live;
    const side = live || fixed || !!slide.terminal;
    const table = slide.table
      ? "<table><thead><tr>" + slide.table.head.map((h) => "<th>" + h + "</th>").join("") + "</tr></thead><tbody>" +
          slide.table.rows.map((r) => "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") +
        "</tbody></table>"
      : "";
    const text =
      '<div class="slide-text">' +
        '<p class="eyebrow">' + CTD.esc(slide.section) + "</p>" +
        '<h2 class="stage-title">' + CTD.esc(slide.title) + "</h2>" +
        (slide.points ? '<ul class="slide-points">' + slide.points.map((pt) => "<li>" + pt + "</li>").join("") + "</ul>" : "") +
        table +
        (slide.steps ? '<ol class="slide-steps">' + slide.steps.map((st) => "<li>" + st + "</li>").join("") + "</ol>" : "") +
        (slide.note ? '<p class="slide-note">' + slide.note + "</p>" : "") +
        (slide.answer ? '<div class="box answer" data-step="1"><h3>Answer</h3><p>' + slide.answer + "</p></div>" : "") +
      "</div>";

    const sideId = "live-" + ctx.index;
    const sideHtml = fixed
      ? '<div class="split-side">' + CTD.code(slide.code, { lang: slide.lang, label: slide.lang === "bash" ? "Terminal" : CTD.isPython(slide.lang) ? "Example (runs on your own computer)" : "Example" }) +
          (slide.output ? CTD.terminal(slide.output, { label: "Output" }) : "") + "</div>"
      : '<div id="' + sideId + '"></div>';

    const steps = [{ say: slide.ask || "Do you have questions about this slide? Unmute or use the chat." }];
    if (slide.answer) steps.push({ say: "Compare this answer with yours. Do you have questions about it?" });

    return {
      html: '<div class="slide' + (side ? "" : " no-code") + '">' + text + (side ? sideHtml : "") + "</div>",
      steps,
      mount(stage) {
        const host = stage.querySelector("#" + sideId);
        if (!host) return;
        if (slide.terminal) CTD.mountTerminal(host, slide.terminal);
        else if (live) CTD.mountEditor(host, slide.code, { inputs: slide.inputs || "", files: slide.files || null });
      }
    };
  }
});

function findSection(week, id) {
  return ((week && week.slides) || []).find((s) => s.id === id);
}

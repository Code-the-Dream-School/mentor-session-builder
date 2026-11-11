/*
  Teach: concept slides with a live Python editor.
  Each week file lists slide sections in week.slides. A plan block such as
  "teach-basics" shows the section whose id is "basics".

  Slide fields (all optional except title):
    title    slide heading
    points   short explanations, one idea each (HTML allowed)
    table    { head: [...], rows: [[...], ...] } (HTML allowed in cells)
    steps    an ordered list (for procedures)
    note     a small aside under the points
    code     starter code for the live editor; the mentor can change it live
    inputs   answers for input() in the starter code, one per line
    ask      a question for students, shown in the prompt bar
    answer   shown after the question (HTML allowed)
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
    return n + (n === 1 ? " slide" : " slides") + (sec.slides.some((s) => s.code) ? " with a live code editor" : "");
  },
  mentor: {
    what: "Short concept slides. Most slides have a live Python editor, so you can change the code and run it when students ask \"what if…?\". Each slide ends with a question for students, and the next step shows an answer.",
    tips: [
      "Ask the question on the slide before you reveal the answer. Give students 10 to 20 seconds to think, or ask them to answer in the chat.",
      "Use the editor for student questions. Ask a student to tell you what to type, then run it together.",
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
    const hasCode = !!slide.code;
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

    const editorId = "live-" + ctx.index;
    const steps = [{ say: slide.ask || "Do you have questions about this slide? Unmute or use the chat." }];
    if (slide.answer) steps.push({ say: "Compare this answer with yours. Do you have questions about it?" });

    return {
      html: '<div class="slide' + (hasCode ? "" : " no-code") + '">' + text + (hasCode ? '<div id="' + editorId + '"></div>' : "") + "</div>",
      steps,
      mount(stage) {
        if (hasCode) CTD.mountEditor(stage.querySelector("#" + editorId), slide.code, { inputs: slide.inputs || "" });
      }
    };
  }
});

function findSection(week, id) {
  return ((week && week.slides) || []).find((s) => s.id === id);
}

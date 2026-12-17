/* Predict-Then-Check: read code, commit to a prediction, then reveal. */
CTD.registerActivity("predict", {
  name: "Predict-Then-Check",
  tagline: "Read the code, predict the output, and then check it.",
  itemLabel: "Snippet",
  minutes: 15,
  mentor: {
    what: "Students read a short piece of code, predict the output in a chat waterfall, explain their thinking, and then see the answer. Plan on 3 to 5 minutes for each snippet.",
    tips: [
      "Hold the waterfall: everyone types, and nobody sends until you say \"go.\" This stops students from copying the first answer.",
      "When predictions differ, ask a student with a less common answer to explain first. A wrong answer with reasonable thinking leads to the best discussion.",
      "Do not confirm or correct answers before the reveal. Let the output do that.",
      "After the reveal, open the code in the live editor and test students' \"what if\" ideas.",
      "The lessons use the same name for their \"Predict-Then-Check\" AI prompts, so students already know the idea."
    ]
  },
  items: (week) => week.predict,
  render(item, ctx) {
    const pre = "pr-code-" + ctx.index;
    return {
      html:
        '<div class="split">' +
          '<div class="split-main">' +
            '<p class="eyebrow">' + CTD.esc(item.concept) + "</p>" +
            '<h2 class="stage-title">' + CTD.esc(item.title) + "</h2>" +
            CTD.code(item.code, { id: pre, lang: item.lang, label: item.lang === "bash" ? "Read the commands. Do not run them yet." : "Read the code. Do not run it yet." }) +
            CTD.filesBlock(item.files) +
            (item.input ? '<p class="input-note">When <code>input()</code> runs, the user types <kbd>' + CTD.esc(item.input) + "</kbd>.</p>" : "") +
          "</div>" +
          '<div class="split-side">' +
            '<div class="placeholder" data-step="1"><p>Write your prediction in the <strong>chat</strong>.</p></div>' +
            '<div data-step="4">' + CTD.terminal(item.output, { label: CTD.isPython(item.lang) ? "What Python prints" : "What the terminal shows" }) + "</div>" +
            '<div class="box answer" data-step="5"><h3>Why</h3><ul>' + item.explain.map((e) => "<li>" + e + "</li>").join("") + "</ul></div>" +
            (CTD.isRunnable(item) ? '<div data-step="5">' + CTD.editButton(pre, "Test a change in the live editor", item.input, item.files) + "</div>" : "") +
          "</div>" +
        "</div>",
      steps: [
        { say: CTD.isPython(item.lang) ? "Read the code quietly, and do not run it. What will it print, line by line?" : "Read the commands quietly, and do not run them. What will the terminal show?", timer: 45 },
        { say: "Type your prediction in the chat, but <strong>do not press Enter yet</strong>." },
        { say: "3, 2, 1, <strong>send!</strong> Look through the chat. Do the predictions match?" },
        { say: "If your prediction is different from most, please explain first. What did you predict, and <strong>why</strong>?" },
        { say: (CTD.isPython(item.lang) ? "This is what Python prints." : "This is what the terminal shows.") + " Did anything surprise you?" },
        { say: "Can someone explain the output in their own words? What would you change to test your idea?" }
      ]
    };
  }
});

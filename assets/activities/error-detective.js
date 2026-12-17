/* Error Detective: read a traceback from the bottom up (Where, What, Why), then fix it. */
CTD.registerActivity("errorDetective", {
  name: "Error Detective",
  tagline: "Read error messages from the bottom up to find the cause.",
  itemLabel: "Case",
  minutes: 15,
  mentor: {
    what: "Students see code and the real error it produced. They read the error message from the bottom up and name the Where, the What, and the Why before anyone fixes it. Plan on 3 to 5 minutes for each case.",
    tips: [
      "Ask a volunteer to read the error message aloud, starting from the last line. Reading it aloud makes long error messages feel normal.",
      "Ask for the Why in students' own words. Repeating the error text back is not enough.",
      "Some cases have a misleading suggestion or a confusing message on purpose, so students practice staying calm when the error is not helpful.",
      "Cases marked \"with no error message\" have wrong output instead of an error. They lead well into print debugging.",
      "At the fix step, open the code in the live editor and let students tell you what to change."
    ]
  },
  items: (week) => week.errorDetective,
  render(item, ctx) {
    const pre = "ed-code-" + ctx.index;
    const silent = !!item.silent;
    return {
      html:
        '<div class="split">' +
          '<div class="split-main">' +
            '<p class="eyebrow">Case ' + (ctx.index + 1) + (silent ? ", with no error message" : "") + "</p>" +
            '<h2 class="stage-title">' + CTD.esc(item.title) + "</h2>" +
            CTD.code(item.code, { id: pre, lang: item.lang, label: item.lang === "bash" ? "The commands" : "The code" }) +
            CTD.filesBlock(item.files) +
            (item.input ? '<p class="input-note">The user typed <kbd>' + CTD.esc(item.input) + "</kbd>.</p>" : "") +
            '<div data-step="1">' +
              CTD.terminal(item.traceback, { label: silent ? "What it printed" : "The error message", emphasizeLast: !silent }) +
              (silent && item.expected ? '<p class="expected">' + CTD.esc(item.expected) + "</p>" : "") +
            "</div>" +
            (CTD.isRunnable(item) ? '<div data-step="4">' + CTD.editButton(pre, "Fix it in the live editor", item.input, item.files) + "</div>" : "") +
          "</div>" +
          '<div class="split-side">' +
            '<div class="clues" data-step="2">' +
              '<div class="clue"><span class="clue-k">Where</span><span class="clue-q">Which line?</span><span class="clue-a" data-step="3">Line ' + item.where + "</span></div>" +
              '<div class="clue"><span class="clue-k">What</span><span class="clue-q">' + (silent ? "What kind of problem?" : "Which error type?") + '</span><span class="clue-a" data-step="3">' + CTD.esc(item.what) + "</span></div>" +
              '<div class="clue"><span class="clue-k">Why</span><span class="clue-q">The cause, in your own words</span><span class="clue-a clue-why" data-step="4">' + item.why + "</span></div>" +
            "</div>" +
            '<div data-step="5">' + CTD.code(item.fix, { lang: item.lang, label: "One way to fix it" }) + "</div>" +
            '<div class="box answer" data-step="5"><h3>Remember</h3><p>' + item.takeaway + "</p></div>" +
          "</div>" +
        "</div>",
      steps: [
        { say: silent ? "This code runs without an error. Read it first. What should it do?" : "Someone ran this code and got an error. Read the code first." },
        { say: silent ? "Read the output aloud. Does it match what you expected?" : "Who will read the error message aloud? <strong>Start from the bottom line.</strong>" },
        { say: "In the chat, write the <strong>Where</strong> (which line), the <strong>What</strong> (which error type), and the <strong>Why</strong> (the cause, in your own words)." },
        { say: "Check the Where and the What. Did the chat agree?" },
        { say: "This is the Why. How would you fix it? Describe the change before we look at a fix." },
        { say: "This is one fix. Is your fix different? Would it also work?" }
      ],
      update(step) {
        CTD.markLines(pre, step >= 3 ? [item.where] : []);
      }
    };
  }
});

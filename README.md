# CTD Group Session Tools

Interactive, screen-shareable session materials for Code the Dream group mentors. A mentor
picks the week and the day of their session and gets a suggested one-hour plan. The plan mixes
short **Teach** blocks (concept slides with a live Python editor) with **Practice** blocks
(activities that hand the work to students). Then the mentor shares their screen.

Everything on the student screen is written for students. A new mentor can follow the steps as
written, and the session will still be student-centered.

**Status:** covers Intro to Python, Weeks 1–11.

---

## How mentors use it

1. Open the **Session Builder** (`index.html`). Pick the course, the week, and the session day.
2. Adjust the suggested plan if needed: swap blocks, reorder them, or change the times.
   Times change in 5-minute steps, because exact estimates are hard to make. The builder shows how much of the hour is teaching and how much is practice.
3. Click **Open the student screen**, share that browser tab on Zoom, and open each block in order.
4. Inside a block, the bar at the bottom tells students what to do next. Press **→** (or
   **Next**) to reveal the next step.

The plan is stored in the URL, so a mentor can bookmark it or post it in Slack.

### Why the day matters

Content weeks run from Wednesday to Tuesday, so the day tells you where students are. Each week
file sets its own suggested plans. Week 1 uses these:

| Days | Where students are | Week 1 plan (60 min) | Teaching |
|---|---|---|---|
| Wed, Thu | New to the content | Check-in · Teach basics · Predict · Teach operators · Teach debugging · Error Detective · Wrap-up | 50% |
| Fri–Sun | Partway through the assignment | Check-in · Teach operators · Teach debugging · AI Code Review · Bug Clinic · Wrap-up | 33% |
| Mon, Tue | Fixing last bugs and submitting | Check-in · Teach version control · Bug Clinic · Wrap-up | 17% |

---

## The blocks

| Block | What happens | Content it needs |
|---|---|---|
| **Teach** | Concept slides. Most slides have a live Python editor, and every slide ends with a question and an answer. | `slides` |
| **Check-in** | Zoom-reaction poll on assignment progress and a one-word chat waterfall | `objectives` |
| **Predict-Then-Check** | Students read code, predict in a chat waterfall, explain, and then see the output | `predict` |
| **Error Detective** | Students read a real error message from the bottom up: Where, What, Why, and then a fix | `errorDetective` |
| **AI Code Review** | Students judge AI-written code against the real requirements and find problems *and* strengths | `aiReview` |
| **Project Stand-up** | Each student shares what they finished, what is next, and where they are stuck, about 90 seconds each. For project weeks. | `standup` |
| **Bug Clinic** | A student shares a bug and keeps the keyboard while the group suggests things to check. Includes a submission checklist. | `bugClinic` |
| **Wrap-up** | Fist-to-five on the week's goals, an exit ticket, and what is due | `objectives`, `beforeNextSession` |

### The live Python editor

Teach slides have a live editor, and the practice blocks have buttons that open their code in one.
The editor runs **real Python 3.12 in the browser** with [Pyodide](https://pyodide.org). Nothing
is installed, nothing is sent to a server, and students need nothing extra.

- Python downloads (about 10 MB) the first time an editor appears, and the browser caches it after that.
- Error messages match real Python, including line numbers, `^^^` markers, and "Did you mean" suggestions.
- `input()` reads answers from the editor's **Input** box, one line per call, so students can see
  what was typed. If the box runs out of answers, the browser's pop-up box asks instead.
- **Ctrl+Enter** runs the code. **Reset** restores the original code.
- Limitation: a program that never ends (an infinite loop) freezes the tab until it is reloaded.
  This does not matter for Week 1, but keep it in mind for loop weeks.

---

## Run it locally

There is no build step and there are no dependencies. From this folder, run:

```bash
python3 -m http.server 8765
```

Then open <http://localhost:8765>.

## Publish on GitHub Pages

1. Put the contents of this `site/` folder at the root of a repository (or in a `/docs` folder).
2. In the repository, go to **Settings → Pages → Build and deployment → Deploy from a branch**,
   and pick the branch and folder.
3. Share `https://<org>.github.io/<repo>/` with mentors.

---

## Writing content

All student-facing text follows **[WRITING_STYLE.md](WRITING_STYLE.md)**, the same guide the
curriculum uses. Many students are English language learners, so in short:

- Write complete sentences. Imperatives ("Run the code.") are fine.
- Use literal language. Avoid idioms and phrasal verbs ("figure out" → "find").
- Use full verb forms in explanations ("do not", not "don't").
- State the point directly. Avoid the "X is not Y. It is Z." pattern.
- Ask a question only when the answer follows. Check-for-understanding questions are the exception.
- Use one term for one concept.

Read new text aloud once before publishing. The style guide's checklist covers the rest.

### Add a new week

1. Copy `content/python-intro/week-01.js` to `week-02.js` (always two digits).
2. Change `week`, `title`, the slides, the activity content, and the `plans`. The comments at
   the top of the file list the rules.
3. Add the week to `content/courses.js`.

You do not need to change any code.

### Content rules

- **Use only what students have learned by that week.** List the limits in a comment at the
  top of the week file, as Week 1 does.
- **Run every snippet in real Python and paste the real output.** In tracebacks, rename the file
  to `main.py`. Week 1 was checked against Python 3.12, which is the version the live editor uses.
- **Write to students** ("you"), never to the mentor. Guidance for mentors goes in each
  activity's `mentor` block, which appears only in the Session Builder.
- **Do not reuse the lesson's own examples.** Students should apply the ideas to new code.
- **AI Code Review examples should run without errors** but miss real assignment requirements.
- Plain fields are escaped automatically. Explanation fields such as `points`, `answer`, `why`,
  `takeaway`, and `detail` accept simple HTML (`<code>`, `<strong>`, `<em>`).

### Slide fields

```js
{
  title: "Variables",                    // required
  points: ["A <strong>variable</strong> is ..."],
  table: { head: ["Type", "Example"], rows: [["<code>int</code>", "42"]] },
  steps: ["First step", "Second step"],  // a numbered list, for procedures
  note: "A small aside.",
  code: 'team = "Blue Herons"\nprint(team)',  // starter code for the live editor
  inputs: "45",                           // answers for input(), one per line
  files: { "notes.txt": "line one\nline two\n" },  // data files the code can read
  ask: "A question for students.",       // shown in the prompt bar
  answer: "The answer, shown on the next step."
}
```

Other kinds of slides:

- **Terminal commands, Git, JSON, and other non-Python code:** add `lang: "bash"` (or `"json"`,
  `"text"`) and an optional `output`. The code appears as a fixed block instead of a live editor.
  Record real output from a real terminal.
- **Practice terminal:** add `terminal: { cwd: "~", tree: { "python_class": { "working": {},
  "hello.py": "print('hi')" } } }` instead of `code`. In `tree`, a string is a file (its contents)
  and an object is a folder. The tree is the student's home folder (`/Users/student`). The
  terminal supports `pwd`, `ls`, `ls -a`, `ls -l`, `cd`, `mkdir`, `mkdir -p`, `touch`, `cat`,
  `echo`, `clear`, and `python file.py` (which really runs the file).
- **Python that cannot run in the browser** (for example `requests`, `matplotlib`, or `pytest`):
  add `run: false`. The code appears highlighted but fixed, with an optional `output`. Record
  the output from a real run on a computer, or copy it from the lesson.

### Data files

Code can read files. Add `files` to a slide, a Predict item, an Error Detective case, or an AI
Code Review item. The keys are paths relative to the folder the program runs in
(`/home/student/project`), so `"../data/expenses.csv"` also works. Every run starts with fresh
copies of the files, and the editor shows any files the program creates or changes.

### Other content fields

| Field | Where | What it does |
|---|---|---|
| `input` | Predict, Error Detective | What the user types (shown to students; also used when checking) |
| `fixInput` | Error Detective | Answers for `input()` when the checker runs the `fix` |
| `testInput` | AI Code Review | Pre-fills the Input box when a mentor opens the code in the editor |
| `sampleInput` | AI Code Review | Answers that produce `sampleOutput`, so the checker can compare them exactly |
| `lang` | Predict, Error Detective, AI Code Review | `"bash"` for terminal commands; shown as a fixed block |
| `run` | anywhere with `code` | `false` for Python that cannot run in the browser; shown as a fixed block |
| `standup` | the week | Turns on the Project Stand-up block. `{}` uses the default questions; `{ prompts: [...] }` changes them |

### Check a week before publishing

Run the checker from this folder:

```bash
python3 tools/check_week.py content/python-intro/week-03.js
```

It confirms that the plans add up to 60 minutes in 5-minute steps, runs every Python snippet the
same way the live editor does, compares the result with the recorded output, and flags common
style-guide problems. Fix every **ERROR**. Read every **WARN** and decide whether it is intentional,
such as a slide that shows an error on purpose. Terminal (`lang: "bash"`) examples are not run
automatically, so check those by hand.

## Add a course

Add an entry to `content/courses.js` and create `content/<course-id>/week-NN.js`. The live
editor runs Python only. A course in another language would show its code as static blocks
until an editor for that language is added.

## Add a block type

1. Create `assets/activities/<name>.js` and call `CTD.registerActivity(id, { ... })`. The file
   `predict.js` is the simplest example. A block type provides:
   - `name`, `tagline` (student-facing), `minutes` (the default length), and optionally `kind: "teach"`
   - `mentor: { what, tips }`, shown only in the Session Builder
   - `items(week, ctx)`: the list of things to work through
   - `render(item, ctx)`: returns `{ html, steps, mount?, update?, restart? }`. Any element in
     `html` with `data-step="N"` stays hidden until step N.
2. Add a `<script>` tag for it to `index.html`, `session.html`, and `activity.html`.
3. Add its id to `CTD.availableBlocks` in `assets/core.js`.

---

## Design and accessibility

The design is minimal. Pages are white with plain text, and brand colors mark only what needs attention:

- **Navy** is used for code, headings, buttons, and the current step. Code blocks are dark navy
  with light text (16:1 contrast). On the old slides, the light gray code blocks were 1.06:1 on
  white, which is why they were hard to see.
- **Red** is used only for small section labels, as `#C2361A` (5.47:1). Brand Red `#FF5C35` is
  3.07:1 on white, which is too low for text.
- **Soft teal** marks revealed answers, and **yellow** marks the line of code being discussed.
- Text uses Montserrat 500, not Light, so it stays readable over Zoom. Gotham requires a license,
  so the site uses Montserrat from Google Fonts.
- Every text and background pair meets WCAG AA. Keyboard navigation works throughout, and the
  reveal animations respect `prefers-reduced-motion`.

## File map

```
index.html             Session Builder (for mentors)
session.html           Today's plan (for students)
activity.html          Runs one block of the plan
WRITING_STYLE.md       Writing rules for all student-facing text
assets/core.js         Content registry, plan blocks, highlighter, timers
assets/editor.js       Live Python editor (CodeMirror + Pyodide)
assets/terminal.js     Practice terminal (pretend command line)
assets/runner.js       Step-by-step block engine
assets/planner.js      Session Builder logic
assets/activities/     One file per block type
assets/style.css       All styles
content/courses.js     The list of courses and weeks
content/<course>/      One file per week
tools/check_week.py    Checks a week file (structure, code output, style)
```

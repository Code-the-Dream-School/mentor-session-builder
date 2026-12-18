# Maintaining the Group Session Tools

This guide is for people (and Claude) who add or change content, fix bugs, or publish the site.
Mentors who only run sessions need [README.md](README.md).

**Current content:** Intro to Python, Weeks 1–11.

---

## Project rules

These rules apply to every change.

1. **Write to students.** Mentors share their screen, so everything in a week file speaks to
   students ("you"). Guidance for mentors goes only in each activity's `mentor` block, which
   appears in the Session Builder.
2. **Follow [WRITING_STYLE.md](WRITING_STYLE.md)** in all student-facing text. Many students are
   English language learners.
3. **Use only what students have learned by that week.** Each week file lists the limits in a
   comment at the top.
4. **Never invent output.** Run every snippet and paste the real output. Run `tools/check_week.py`
   before publishing.
5. **Do not give away graded work.** Assignments open with graded "Read First" tasks, where
   students explain and fix someone else's code. Session content may teach the same ideas, but
   never with the same code, data, scenario, or answer.
6. **No student roles or name-based features.** Group membership changes from week to week, and
   mentors often do not know their students yet.
7. **Keep the design minimal.** Use white pages and plain text, with brand colors only for emphasis.
   Accessibility (WCAG AA contrast) comes before the brand kit.
8. **No build step.** The site is plain HTML, CSS, and JavaScript, so it runs on GitHub Pages and
   straight from disk.

---

## How the site works

| Page | Who it is for | What it does |
|---|---|---|
| `index.html` | Mentors | The Session Builder: pick a course, week, and day, then adjust the plan |
| `session.html` | Students | Today's plan, as a list of blocks |
| `activity.html` | Students | Runs one block, one step at a time |

A **plan** is a list of blocks with minutes, such as `checkin.5,teach-basics.10,predict.10`. It
travels in the URL, so mentors can bookmark and share it. Each week file suggests three plans,
because content weeks run from Wednesday to Tuesday:

| Plan | Days | Where students are | Typical teaching share |
|---|---|---|---|
| `early` | Wed, Thu | New to the content | 40–60% |
| `mid` | Fri–Sun | Partway through the assignment | 25–40% |
| `late` | Mon, Tue | Fixing last bugs and submitting | 10–20% |

Every plan adds up to 60 minutes, and every block is a multiple of 5 minutes. Mentors also change
times in 5-minute steps, because exact estimates are hard to make.

### Block types

| Block id | Name | Content field it needs |
|---|---|---|
| `teach-<section id>` | Teach (one slide section) | `slides` |
| `checkin` | Check-in | `objectives` |
| `predict` | Predict-Then-Check | `predict` |
| `errorDetective` | Error Detective | `errorDetective` |
| `aiReview` | AI Code Review | `aiReview` |
| `standup` | Project Stand-up | `standup` |
| `bugClinic` | Bug Clinic (with a submission checklist) | `bugClinic` |
| `wrapup` | Wrap-up | `objectives`, `beforeNextSession` |

The Session Builder offers a block only when the week has content for it.

### The live editor and the practice terminal

- The **live editor** runs real Python 3.12 in the browser with [Pyodide](https://pyodide.org)
  (`assets/editor.js`). It downloads about 10 MB on first use. Error messages match real Python,
  with the file named `main.py`. `input()` reads from the editor's Input box. Each run starts
  fresh: new data files, and logging settings reset.
- The **practice terminal** (`assets/terminal.js`) is a pretend command line with a folder tree.
  It supports `pwd`, `ls`, `ls -a`, `ls -l` (simplified), `cd`, `mkdir`, `mkdir -p`, `touch`,
  `cat`, `echo`, `clear`, and `python file.py`, which really runs the file.
- **Limitation:** a program that never ends (an infinite loop) freezes the tab until it is
  reloaded. Never put a runnable infinite loop in content. Show it with `run: false` instead.

---

## Writing content

### Add a new week

1. Copy an existing week file, such as `content/python-intro/week-01.js`, to `week-NN.js`
   (always two digits).
2. Change `week`, `title`, the slides, the activity content, and the `plans`. Update the comment
   at the top that lists what students have and have not learned.
3. Add the week to `content/courses.js`.
4. Run the checker (see below) and fix every error.

You do not need to change any code.

### Add a course

Add an entry to `content/courses.js` and create `content/<course-id>/week-NN.js`. The live editor
runs Python only. In another language, show code with `lang` set to that language (for example
`lang: "javascript"`). The code then appears as a fixed block with its real output, and the
checker does not run it.

### Content rules

- **Use new examples.** Do not reuse the lesson's own examples. Students should apply the ideas
  to new code.
- **AI Code Review examples should run without errors** but miss 1–3 real requirements from the
  assignment's rubric. Include what the AI did well, too.
- **Error Detective** needs real error messages, at least one case with no error but wrong output,
  and at least one case where the message is confusing.
- **Plain fields are escaped automatically.** Explanation fields such as `points`, `answer`, `why`,
  `takeaway`, and `detail` accept simple HTML (`<code>`, `<strong>`, `<em>`).
- Avoid output that changes between runs, such as the current date, random numbers, or folder
  listings, in anything the checker compares.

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
  `"text"`, and so on) and an optional `output`. The code appears as a fixed block. Record real
  output from a real terminal.
- **Practice terminal:** add `terminal: { cwd: "~", tree: { "python_class": { "working": {},
  "hello.py": "print('hi')" } } }` instead of `code`. In `tree`, a string is a file (its contents)
  and an object is a folder. The tree is the student's home folder (`/Users/student`).
- **Python that cannot run in the browser** (for example `requests`, `matplotlib`, or `pytest`):
  add `run: false`. The code appears highlighted but fixed, with an optional `output`. Record the
  output from a real run on a computer.

### Data files

Code can read files. Add `files` to a slide, a Predict item, an Error Detective case, or an AI Code
Review item. The keys are paths relative to the folder the program runs in
(`/home/student/project`), so `"../data/expenses.csv"` also works. Every run starts with fresh
copies, and the editor shows any files the program creates or changes.

### Other content fields

| Field | Where | What it does |
|---|---|---|
| `input` | Predict, Error Detective | What the user types (shown to students; also used by the checker) |
| `fixInput` | Error Detective | Answers for `input()` when the checker runs the `fix` |
| `testInput` | AI Code Review | Pre-fills the Input box when a mentor opens the code in the editor |
| `sampleInput` | AI Code Review | Answers that produce `sampleOutput`, so the checker can compare them exactly |
| `lang` | Predict, Error Detective, AI Code Review | `"bash"` for terminal commands; shown as a fixed block |
| `run` | anywhere with `code` | `false` for Python that cannot run in the browser |
| `standup` | the week | Turns on Project Stand-up. `{}` uses the default questions; `{ prompts: [...] }` changes them |

### Check a week before publishing

```bash
python3 tools/check_week.py content/python-intro/week-03.js
```

The checker needs Node.js and Python 3.12. It confirms that the plans add up to 60 minutes in
5-minute steps, runs every Python snippet the same way the live editor does, compares the result
with the recorded output, and flags common style-guide problems.

- Fix every **ERROR**.
- Read every **WARN**. Some are intentional, such as a slide that shows an error on purpose.
- Code with `lang: "bash"` or `run: false` is not run automatically. Check it by hand.

---

## Run, preview, and publish

**Preview locally.** From this folder, run:

```bash
python3 -m http.server 8765
```

Then open <http://localhost:8765>.

**Publish.** The live site is GitHub Pages, served from the `main` branch of
`Code-the-Dream-School/mentor-session-builder`. Push to `main`, and the site updates in about a
minute.

---

## Change the code

### Add a block type

1. Create `assets/activities/<name>.js` and call `CTD.registerActivity(id, { ... })`. The file
   `predict.js` is the simplest example. A block type provides:
   - `name`, `tagline` (student-facing), `minutes` (the default length), and optionally
     `kind: "teach"` or `kindLabel`
   - `mentor: { what, tips }`, shown only in the Session Builder
   - `items(week, ctx)`: the list of things to work through
   - `render(item, ctx)`: returns `{ html, steps, mount?, update?, restart? }`. Each step is
     `{ say, timer?, timerLabel? }`. Any element in `html` with `data-step="N"` stays hidden until
     step N.
2. Add a `<script>` tag for it to `index.html`, `session.html`, and `activity.html`.
3. Add its id to `CTD.availableBlocks` in `assets/core.js`.

### Design and accessibility

- **Navy** is used for code, headings, buttons, and the current step. Code blocks are dark navy
  with light text (16:1 contrast).
- **Red** is used only for small section labels, as `#C2361A` (5.47:1). Brand Red `#FF5C35` is
  3.07:1 on white, which is too low for text.
- **Soft teal** marks revealed answers, and **yellow** marks the line of code being discussed.
- Text uses Montserrat 500 from Google Fonts. Gotham requires a license, and Light weights are hard
  to read over Zoom.
- Every text and background pair meets WCAG AA. Keyboard navigation works throughout, and reveal
  animations respect `prefers-reduced-motion`.

### File map

```
README.md              Guide for mentors
MAINTAINING.md         This guide
CLAUDE.md              Short rules for Claude sessions that work on this repository
WRITING_STYLE.md       Writing rules for all student-facing text
index.html             Session Builder (for mentors)
session.html           Today's plan (for students)
activity.html          Runs one block of the plan
assets/core.js         Content registry, plan blocks, highlighter, timers
assets/editor.js       Live Python editor (CodeMirror + Pyodide)
assets/terminal.js     Practice terminal
assets/runner.js       Step-by-step block engine
assets/planner.js      Session Builder logic
assets/activities/     One file per block type
assets/style.css       All styles
content/courses.js     The list of courses and weeks
content/<course>/      One file per week
tools/check_week.py    Checks a week file (structure, code output, style)
```

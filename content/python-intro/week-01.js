/*
  Python Intro — Week 1: Python Basics
  ------------------------------------
  Everything students see during this week's sessions lives in this file.
  To make a new week, copy this file, rename it (week-02.js, ...), change the
  content, and add the week to content/courses.js.

  Rules for writing content (MAINTAINING.md has more detail):
  - Follow WRITING_STYLE.md. Most students are adults, and many are English
    language learners: use complete sentences, literal language, and full
    verb forms ("do not", not "don't") in explanations.
  - Only use Python that students have been taught by THIS week.
  - Run every snippet in real Python and paste the real output or traceback.
  - Write to students ("you"), because mentors share this screen.
  - Do not reuse the lesson's own examples. Students should apply ideas to new code.

  Taught by the end of Week 1: int/float/str/bool, type(), print() with commas,
  input(), int()/float()/str()/bool(), arithmetic/comparison/logical operators,
  + concatenation, f-strings and :.2f, .lower() .upper() .strip() .replace()
  .split() .join(), method chaining, five error types, print debugging,
  version control concepts (Git, GitHub, repository, remote, local),
  comments (#), and predicting output before running code (Read First).
  NOT taught yet: if/else, loops, lists (beyond split), len(), indexing,
  try/except, f-string alignment specs, local Git commands.

  Read First (graded): Task A predicts int("42") + 8, "42" + "8", int(7.9),
  10 / 2, and float("3") * 2. Task B runs age + 1 on an input() value and
  reads the TypeError. Never reuse that code, data, or scenario here, and
  never ask students to explain those exact lines.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 1,
  title: "Python Basics",
  environment: "Google Colab",

  objectives: [
    "Create variables that store different data types and convert between them",
    "Use print() to show output and input() to collect it",
    "Read a Python error message and find what went wrong and where",
    "Predict what a line of code will print, run it, and explain any difference",
    "Write and run a short script that produces meaningful output",
    "Explain what version control is used for"
  ],

  beforeNextSession: [
    "Do the Read First tasks in a separate Colab cell. Write your answers as comments at the top of your script.",
    "Finish all five sections of the Profile Card Builder in one Colab cell.",
    "Copy your code into assignment-1.py on GitHub and open a pull request.",
    "Record your 3 to 5 minute video reflection.",
    "Submit both links (the pull request and the video) in CTD Learns.",
    "If you are stuck, post your error message in your class discussion channel on Slack."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, teach-<section id>,
  // predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["checkin", 5], ["teach-basics", 10], ["predict", 10], ["teach-operators", 10],
      ["teach-debugging", 10], ["errorDetective", 10], ["wrapup", 5]
    ],
    mid: [
      ["checkin", 5], ["teach-operators", 10], ["teach-debugging", 10],
      ["aiReview", 15], ["bugClinic", 15], ["wrapup", 5]
    ],
    late: [
      ["checkin", 5], ["teach-git", 10], ["bugClinic", 35], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // TEACH: concept slides. Each section can be its own block in the plan.
  // code = starter code for the live editor (every snippet was run in Python 3.12)
  // ------------------------------------------------------------------
  slides: [
    {
      id: "basics",
      title: "Variables, data types, and input",
      slides: [
        {
          title: "Variables",
          points: [
            "A <strong>variable</strong> is a name that stores a value.",
            "The <code>=</code> sign means <strong>assign</strong>. Python puts the value on the right into the name on the left.",
            "You can give a variable a new value at any time.",
            "Use lowercase names with underscores between words, such as <code>team_size</code>."
          ],
          code: 'team = "Blue Herons"\nteam_size = 6\nprint(team)\nprint(team_size)\n\nteam = "Red Foxes"\nprint(team)',
          ask: "Line 6 gives <code>team</code> a new value. What happens to the old value, \"Blue Herons\"?",
          answer: "Python replaces it. After line 6, <code>team</code> stores \"Red Foxes\", and the old value is gone."
        },
        {
          title: "The four core data types",
          points: [
            "Every value in Python has a <strong>type</strong>. The type tells Python what kind of data it is.",
            "The <code>type()</code> function tells you the type of a value."
          ],
          table: {
            head: ["Type", "What it stores", "Examples"],
            rows: [
              ["<code>int</code>", "Whole numbers", "<code>42</code>, <code>-3</code>, <code>0</code>"],
              ["<code>float</code>", "Decimal numbers", "<code>3.14</code>, <code>98.6</code>"],
              ["<code>str</code>", "Text, always in quotes", "<code>\"hello\"</code>, <code>\"123\"</code>"],
              ["<code>bool</code>", "True or False", "<code>True</code>, <code>False</code>"]
            ]
          },
          code: 'print(type(7))\nprint(type(7.5))\nprint(type("7"))\nprint(type(True))',
          ask: "Line 3 contains the digit 7. Why does Python say it is a <code>str</code>?",
          answer: "The quotation marks make it text. Anything inside quotation marks is a string, even digits."
        },
        {
          title: "print() and input()",
          points: [
            "<code>print()</code> shows output. When you separate items with commas, Python adds a space between them.",
            "<code>input()</code> shows a question, waits for the user to type, and gives back what they typed.",
            "<strong><code>input()</code> always returns a string</strong>, even when the user types a number."
          ],
          code: 'name = input("What is your name? ")\nprint("Welcome,", name)\nprint(type(name))',
          inputs: "Amara",
          ask: "Change the input to a number, such as 19, and run the code again. Which type does Python report?",
          answer: "Python reports <code>&lt;class 'str'&gt;</code>. The <code>input()</code> function always returns a string."
        },
        {
          title: "Converting between types",
          points: [
            "To do math with user input, convert it to a number first.",
            "If a value cannot be converted, Python raises a <code>ValueError</code>. For example, <code>int(\"ten\")</code> fails. You will learn to handle this in Week 8."
          ],
          table: {
            head: ["Function", "What it does", "Example"],
            rows: [
              ["<code>int()</code>", "Converts to a whole number", "<code>int(\"15\")</code> gives <code>15</code>"],
              ["<code>float()</code>", "Converts to a decimal number", "<code>float(\"3.5\")</code> gives <code>3.5</code>"],
              ["<code>str()</code>", "Converts to text", "<code>str(15)</code> gives <code>\"15\"</code>"],
              ["<code>bool()</code>", "Converts to True or False", "<code>bool(1)</code> gives <code>True</code>"]
            ]
          },
          code: 'minutes = input("Minutes of practice today? ")\ntotal = int(minutes) + 30\nprint("Total minutes:", total)',
          inputs: "45",
          ask: "Change <code>int</code> to <code>float</code> on line 2. Predict the new output, and then run it.",
          answer: "The output is <code>Total minutes: 75.0</code>. <code>float()</code> gives a decimal number, and a float plus an int gives a float."
        }
      ]
    },
    {
      id: "operators",
      title: "Operators and strings",
      slides: [
        {
          title: "Arithmetic operators",
          table: {
            head: ["Operator", "Name", "Example", "Result"],
            rows: [
              ["<code>+</code> <code>-</code> <code>*</code>", "Add, subtract, multiply", "<code>4 * 2</code>", "<code>8</code>"],
              ["<code>/</code>", "Division (always a float)", "<code>9 / 3</code>", "<code>3.0</code>"],
              ["<code>//</code>", "Integer division (drops the decimal)", "<code>7 // 2</code>", "<code>3</code>"],
              ["<code>%</code>", "Remainder", "<code>7 % 3</code>", "<code>1</code>"],
              ["<code>**</code>", "Power", "<code>2 ** 3</code>", "<code>8</code>"]
            ]
          },
          code: 'cookies = 23\npeople = 4\nprint(cookies / people)\nprint(cookies // people)\nprint(cookies % people)\nprint(2 ** 5)',
          ask: "Each person gets 5 whole cookies. Which line tells you how many cookies are left over?",
          answer: "Line 5 does. The <code>%</code> operator gives the remainder: 23 divided by 4 is 5, with 3 left over."
        },
        {
          title: "Comparison and logical operators",
          points: [
            "Comparison operators (<code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>) give <code>True</code> or <code>False</code>.",
            "<code>==</code> checks whether two values are equal. <code>=</code> assigns a value.",
            "<code>and</code> needs both sides to be True. <code>or</code> needs at least one side to be True. <code>not</code> reverses a value."
          ],
          code: 'temperature = 31\nis_raining = False\nprint(temperature > 25)\nprint(temperature == 30)\nprint(temperature > 25 and not is_raining)',
          ask: "Change <code>is_raining</code> to <code>True</code>. Which lines print something different?",
          answer: "Only line 5 changes. <code>not is_raining</code> becomes False, so the whole <code>and</code> expression becomes False."
        },
        {
          title: "Combining strings and f-strings",
          points: [
            "<code>+</code> joins two strings. To join a string and a number, convert the number with <code>str()</code> first.",
            "An <strong>f-string</strong> starts with <code>f</code> before the quotation mark. Python fills in anything inside <code>{ }</code>, and it converts numbers for you.",
            "<code>:.2f</code> inside the braces shows a number with exactly two decimal places."
          ],
          code: 'item = "notebook"\nprice = 3.5\nquantity = 4\nprint("Item: " + item)\nprint(f"{quantity} x {item} costs ${price * quantity:.2f}")',
          ask: "Change line 4 so it also shows the quantity, and keep using <code>+</code>. What else do you need?",
          answer: "You need <code>str(quantity)</code>, because <code>+</code> cannot join a string and a number."
        },
        {
          title: "String methods",
          points: [
            "A <strong>method</strong> is a function that belongs to a value. You call it with a dot: <code>name.upper()</code>.",
            "<code>.strip()</code> removes spaces at the start and end. <code>.lower()</code> and <code>.upper()</code> change the case. <code>.replace(old, new)</code> swaps text.",
            "<code>.split()</code> breaks text into a list. You will learn about lists in Week 4.",
            "You can <strong>chain</strong> methods. Python runs them from left to right."
          ],
          code: 'signup = "  MARIA lopez  "\nclean = signup.strip().lower()\nprint(clean)\nprint(clean.replace(" ", "_"))\nprint(clean.split())',
          ask: "What would <code>signup.lower().strip()</code> print? Is it the same as line 3?",
          answer: "Yes, it prints the same thing here. The order of methods matters only when one method changes what the next method works on."
        }
      ]
    },
    {
      id: "debugging",
      title: "Scripts and debugging",
      slides: [
        {
          title: "Scripts run from top to bottom",
          points: [
            "A <strong>script</strong> is a file of Python code. Python runs it one line at a time, from line 1 to the end.",
            "If you use a variable before you create it, Python raises a <code>NameError</code>.",
            "<strong>Build, test, build:</strong> write a few lines, run them, and fix any problem before you add more."
          ],
          code: 'print("Starting the program")\ngreeting = f"Hello, {student}!"\nstudent = "Kofi"\nprint(greeting)',
          ask: "Run the code. Then move one line so that the program works.",
          answer: "Move line 3 above line 2. Then <code>student</code> exists before Python uses it."
        },
        {
          title: "Reading an error message",
          points: [
            "Read an error message <strong>from the bottom up</strong>. The last line has the most useful information.",
            "<strong>Where:</strong> the line number tells you which line failed.",
            "<strong>What:</strong> the error type, such as <code>TypeError</code>, tells you the category of problem.",
            "<strong>Why:</strong> the message after the error type describes what went wrong."
          ],
          code: 'servings = "four"\ncups_per_serving = 2\ntotal_cups = int(servings) * cups_per_serving\nprint(f"You need {total_cups} cups of rice.")',
          ask: "Run the code. What are the Where, the What, and the Why?",
          answer: "Where: line 3. What: <code>ValueError</code>. Why: <code>servings</code> stores the word <code>\"four\"</code>, and <code>int()</code> can convert only text that contains digits."
        },
        {
          title: "Five errors to know",
          table: {
            head: ["Error", "What it usually means"],
            rows: [
              ["<code>SyntaxError</code>", "Python cannot read the code. A quotation mark or parenthesis is often missing."],
              ["<code>NameError</code>", "Python does not know a name. It may be misspelled, or it may be defined later."],
              ["<code>TypeError</code>", "The operation does not work with this type, for example a string plus a number."],
              ["<code>ValueError</code>", "The type is right, but the value does not make sense, for example <code>int(\"hello\")</code>."],
              ["<code>IndentationError</code>", "A line starts with spaces that should not be there."]
            ]
          },
          code: 'message = "Ready to debug"\nprint(message)',
          ask: "This code works. How could you change it to cause each of the five errors? Tell us a change, and we will try it.",
          answer: "Remove the closing quotation mark (SyntaxError). Misspell <code>message</code> on line 2 (NameError). Print <code>message + 5</code> (TypeError). Use <code>int(message)</code> (ValueError). Add spaces before <code>print</code> (IndentationError)."
        },
        {
          title: "Debugging with print()",
          points: [
            "Sometimes code runs without an error but gives the wrong answer. Add temporary <code>print()</code> lines to see the values.",
            "Label each debug line, for example <code>\"DEBUG hours:\"</code>, so you know which line printed what.",
            "Print the <code>type()</code> too. Many bugs happen because a value is a string when you expected a number.",
            "Delete the debug lines when you finish."
          ],
          code: 'hours = input("Hours worked? ")\nrate = 18\nprint("DEBUG hours:", hours, type(hours))\npay = float(hours) * rate\nprint("DEBUG pay:", pay)\nprint(f"Pay: ${pay:.2f}")',
          inputs: "7.5",
          ask: "Run it with 7.5 as the input. If you forgot <code>float()</code> on line 4, which debug line would warn you first?",
          answer: "The first debug line would. It shows that <code>hours</code> is a <code>str</code>."
        }
      ]
    },
    {
      id: "git",
      title: "Version control and submitting",
      slides: [
        {
          title: "What is version control?",
          points: [
            "When you save a file, the new version replaces the old one. <strong>Version control</strong> keeps a history of every change, so you can go back to any earlier version.",
            "Version control also lets several people work on the same code without overwriting each other's changes.",
            "<strong>Git</strong> is the tool that tracks changes. It runs on your computer.",
            "<strong>GitHub</strong> is a website that stores Git projects online, so you can share them.",
            "A <strong>repository</strong> (or repo) is a project folder that Git tracks. Your repository is <strong>remote</strong> (on GitHub) this week. In Week 2, you will also make a <strong>local</strong> copy on your computer."
          ],
          ask: "What is the difference between Git and GitHub?",
          answer: "Git is the tool that tracks changes to your files. GitHub is a website that stores repositories online so you can share them."
        },
        {
          title: "Submitting this week's assignment",
          steps: [
            "In Colab, click inside your one code cell, select all of the code, and copy it.",
            "Open your repository on GitHub. Click <strong>Add file</strong>, and then <strong>Create new file</strong>.",
            "Name the file <code>assignment-1.py</code> and paste your code.",
            "Under <strong>Commit new file</strong>, choose <strong>Create a new branch for this commit and start a pull request</strong>. Name the branch <code>assignment-1</code>.",
            "Click <strong>Propose new file</strong>, and then click <strong>Create pull request</strong>.",
            "Copy the pull request link from the address bar. This link is <strong>URL1</strong>."
          ],
          note: "You will learn what branches and pull requests are in Weeks 2 and 3. For now, follow these steps exactly.",
          ask: "Which link do you submit as URL1 in CTD Learns?",
          answer: "Submit the link to your pull request. It looks like <code>github.com/your-name/your-repo/pull/1</code>."
        }
      ]
    },
    {
      id: "assignment",
      title: "This week's assignment",
      slides: [
        {
          title: "The Profile Card Builder",
          points: [
            "You will write <strong>one script</strong> in five sections. Each section adds a new concept.",
            "Keep adding to the same file. Do not delete the earlier sections."
          ],
          table: {
            head: ["Section", "What it does"],
            rows: [
              ["1. Variables and types", "One variable of each core type, printed with <code>type()</code>"],
              ["2. User input and math", "Ask for a name and birth year, then compute the age"],
              ["3. Type conversion and f-strings", "Multiply two numbers that the user types"],
              ["4. Formatted receipt", "Print a receipt from variables, with a computed total"],
              ["5. Profile card", "Ask for five things and print a clean, aligned card"]
            ]
          },
          ask: "Which section does not use <code>input()</code> at all?",
          answer: "Section 4, the receipt. It uses only variables and <code>print()</code>."
        },
        {
          title: "Working in Google Colab",
          points: [
            "Keep <strong>all of your code in one cell</strong>. Then it runs from top to bottom every time, exactly like the <code>.py</code> file you will submit.",
            "Colab saves your notebook to Google Drive automatically while you are signed in.",
            "Build, test, build: run your cell after every few lines.",
            "When <code>input()</code> runs, a box appears below the cell. Type your answer there and press Enter."
          ],
          ask: "Why should all of your code stay in one cell?",
          answer: "Colab runs cells separately. If your code is in several cells, the result depends on which cells you ran and in what order. One cell always runs from top to bottom."
        }
      ]
    }
  ],

  // ------------------------------------------------------------------
  // PREDICT-THEN-CHECK
  // code:   the snippet students read before running anything
  // input:  optional, what the user types when input() runs
  // output: the real output, exactly as Python prints it
  // ------------------------------------------------------------------
  predict: [
    {
      title: "Three ways to divide",
      concept: "Operators",
      code: 'x = 17\nprint(x / 5)\nprint(x // 5)\nprint(x % 5)',
      output: "3.4\n3\n2",
      explain: [
        "<code>/</code> always gives a float, so the result is <code>3.4</code>.",
        "<code>//</code> drops the decimal part, so the result is <code>3</code>.",
        "<code>%</code> gives the remainder. 17 contains three 5s (15), with <code>2</code> left over."
      ]
    },
    {
      title: "Party guests",
      concept: "input() returns a string",
      code: 'adults = input("Adults? ")\nkids = input("Children? ")\nprint("Total guests:", adults + kids)',
      input: "2\n3",
      output: "Adults? 2\nChildren? 3\nTotal guests: 23",
      explain: [
        "<code>input()</code> always returns a <strong>string</strong>, so <code>adults</code> is <code>\"2\"</code> and <code>kids</code> is <code>\"3\"</code>.",
        "When you use <code>+</code> with two strings, Python joins them, so the result is <code>\"23\"</code>.",
        "Python does not raise an error, so this kind of bug is easy to miss. To add the numbers, convert each input with <code>int()</code> first."
      ]
    },
    {
      title: "The order of methods",
      concept: "String methods and chaining",
      code: 'team = " code dream "\nprint(team.strip().replace(" ", "-"))\nprint(team.replace(" ", "-").strip())',
      output: "code-dream\n-code-dream-",
      explain: [
        "Chained methods run <strong>from left to right</strong>.",
        "On line 2, <code>strip()</code> runs first and removes the outside spaces. Only the middle space becomes a dash.",
        "On line 3, <code>replace()</code> runs first and turns <em>all three</em> spaces into dashes. After that, <code>strip()</code> has no spaces to remove."
      ]
    },
    {
      title: "Pay day",
      concept: "Implicit conversion",
      code: 'hours = 7.5\nrate = 20\npay = hours * rate\nprint(pay)\nprint(type(pay))',
      output: "150.0\n<class 'float'>",
      explain: [
        "A float multiplied by an int gives a <strong>float</strong>. Python converts the int automatically. This is called implicit conversion.",
        "That is why the output is <code>150.0</code> and not <code>150</code>."
      ]
    },
    {
      title: "Members only",
      concept: "Logical operators",
      code: 'age = 16\nis_member = True\nprint(age >= 18 or is_member)\nprint(age >= 18 and is_member)\nprint(not is_member)',
      output: "True\nFalse\nFalse",
      explain: [
        "<code>age >= 18</code> is <code>False</code>.",
        "<code>or</code> needs at least one side to be True. <code>is_member</code> is True, so the result is <code>True</code>.",
        "<code>and</code> needs both sides to be True, so the result is <code>False</code>.",
        "<code>not</code> changes <code>True</code> to <code>False</code>."
      ]
    },
    {
      title: "Whole hours",
      concept: "Explicit conversion",
      code: 'minutes = 165\nhours = minutes / 60\nprint(hours)\nprint(int(hours))',
      output: "2.75\n2",
      explain: [
        "<code>/</code> gives a float, so <code>hours</code> is <code>2.75</code>.",
        "<code>int()</code> keeps only the whole number part. It removes <code>.75</code> and gives <code>2</code>.",
        "<code>int()</code> does not round to the nearest whole number. If you need 3 here, <code>int()</code> is the wrong tool."
      ]
    },
    {
      title: "Formatting money",
      concept: "f-string formatting",
      code: 'total = 19.999\nprint(f"Total: ${total:.2f}")\nprint(f"Total: ${total}")',
      output: "Total: $20.00\nTotal: $19.999",
      explain: [
        "<code>:.2f</code> shows exactly two decimal places and rounds the number, so the result is <code>20.00</code>.",
        "Without <code>:.2f</code>, Python prints the full value: <code>19.999</code>.",
        "The <code>$</code> is ordinary text in the string. Python fills in only the part inside <code>{ }</code>."
      ]
    }
  ],

  // ------------------------------------------------------------------
  // ERROR DETECTIVE
  // traceback: real Python 3.12 output (file renamed to main.py)
  // where:     the line number the error points to
  // what:      the error type
  // why:       the cause, in plain language
  // fix:       corrected code
  // fixInput:  answers for input() when checking the fix (tools/check_week.py)
  // silent:    true means no error message; the output is wrong
  // ------------------------------------------------------------------
  errorDetective: [
    {
      title: "The welcome sign",
      code: 'city = input("Where do you live? ")\nprint(f"Welcome to {city}!)',
      traceback: '  File "main.py", line 2\n    print(f"Welcome to {city}!)\n          ^\nSyntaxError: unterminated f-string literal (detected at line 2)',
      where: 2,
      what: "SyntaxError",
      why: "The f-string never ends. There is no closing <code>\"</code> after the <code>!</code>, so Python cannot tell where the text stops. \"Unterminated\" means \"never ended.\"",
      fix: 'city = input("Where do you live? ")\nprint(f"Welcome to {city}!")',
      fixInput: "Durham",
      takeaway: "A SyntaxError means Python could not read the code at all. Because of that, no lines ran, not even line 1."
    },
    {
      title: "Nice to meet you",
      code: 'first = input("First name? ")\nprint(f"Nice to meet you, {first} {last}!")\nlast = input("Last name? ")',
      input: "Ana",
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 2, in <module>\n    print(f"Nice to meet you, {first} {last}!")\n                                       ^^^^\nNameError: name \'last\' is not defined. Did you mean: \'list\'?',
      where: 2,
      what: "NameError",
      why: "The code does create <code>last</code>, but on line 3. Python runs from top to bottom, so <code>last</code> does not exist yet on line 2.",
      fix: 'first = input("First name? ")\nlast = input("Last name? ")\nprint(f"Nice to meet you, {first} {last}!")',
      fixInput: "Ana\nLopez",
      takeaway: "Python suggests \"Did you mean: 'list'?\" That suggestion is a guess, and here it is wrong. The error type and line number are reliable, but the suggestions are sometimes wrong."
    },
    {
      title: "Step counter",
      code: 'steps = 8500\ngoal = 10000\nleft = goal - steps\nprint("Only " + left + " steps to go!")',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 4, in <module>\n    print("Only " + left + " steps to go!")\n          ~~~~~~~~^~~~~~\nTypeError: can only concatenate str (not "int") to str',
      where: 4,
      what: "TypeError",
      why: "<code>left</code> is a number (<code>1500</code>). <code>+</code> can join two strings or add two numbers, but it cannot combine a string and a number.",
      fix: 'steps = 8500\ngoal = 10000\nleft = goal - steps\nprint(f"Only {left} steps to go!")',
      takeaway: "Two fixes work here: <code>str(left)</code> or an f-string. An f-string converts the number for you."
    },
    {
      title: "The price is wrong",
      code: 'price = float(input("Price? $"))\nprint(f"With tax: ${price * 1.07:.2f}")',
      input: "$12.99",
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 1, in <module>\n    price = float(input("Price? $"))\n            ^^^^^^^^^^^^^^^^^^^^^^^^\nValueError: could not convert string to float: \'$12.99\'',
      where: 1,
      what: "ValueError",
      why: "The user typed <code>$12.99</code>. <code>float()</code> can convert <code>\"12.99\"</code>, but the <code>$</code> sign means the text is not a number.",
      fix: '# The code is correct. Type only the number when you run it:\n# Price? $12.99   (the $ is already in the question)\nprice = float(input("Price? $"))\nprint(f"With tax: ${price * 1.07:.2f}")',
      fixInput: "12.99",
      takeaway: "The code was correct, and the input caused the error. The error message shows exactly what the user typed: <code>'$12.99'</code>. You will learn to handle bad input in Week 8."
    },
    {
      title: "Ticket booth",
      code: 'tickets = input("How many tickets? ")\ntotal = tickets * 12.50\nprint(f"Total: ${total:.2f}")',
      input: "4",
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 2, in <module>\n    total = tickets * 12.50\n            ~~~~~~~~^~~~~~~\nTypeError: can\'t multiply sequence by non-int of type \'float\'',
      where: 2,
      what: "TypeError",
      why: "This message is confusing, and that is normal. Here, \"sequence\" means a string. <code>tickets</code> is <code>\"4\"</code>, which is text, and Python cannot multiply text by <code>12.50</code>.",
      fix: 'tickets = int(input("How many tickets? "))\ntotal = tickets * 12.50\nprint(f"Total: ${total:.2f}")',
      takeaway: "When the Why does not make sense, use the Where and the What. A TypeError on a line that uses <code>input()</code> data usually means a missing <code>int()</code> or <code>float()</code>."
    },
    {
      title: "Extra space",
      code: 'name = input("Name? ")\ngreeting = f"Hi, {name}!"\n  print(greeting)',
      traceback: '  File "main.py", line 3\n    print(greeting)\nIndentationError: unexpected indent',
      where: 3,
      what: "IndentationError",
      why: "Line 3 starts with two spaces. Spaces at the start of a line have a meaning in Python, so extra spaces cause an error.",
      fix: 'name = input("Name? ")\ngreeting = f"Hi, {name}!"\nprint(greeting)',
      fixInput: "Sam",
      takeaway: "This error is easy to miss when you copy and paste code. Check the left edge of the line that the error points to."
    },
    {
      title: "The silent bug",
      silent: true,
      code: 'miles = float(input("Miles run this week? "))\ndays = 4\naverage = miles // days\nprint(f"Average: {average:.2f} miles per day")',
      input: "10",
      traceback: 'Miles run this week? 10\nAverage: 2.00 miles per day',
      expected: "10 miles divided by 4 days should be 2.50 miles per day.",
      where: 3,
      what: "No error, but the answer is wrong",
      why: "<code>//</code> is integer division, so it drops the decimal part: 10 // 4 gives <code>2.0</code>. Then <code>:.2f</code> shows it as <code>2.00</code>, which hides the problem.",
      fix: 'miles = float(input("Miles run this week? "))\ndays = 4\naverage = miles / days\nprint(f"Average: {average:.2f} miles per day")',
      takeaway: "Code can have a bug even when Python shows no error message. When the output looks wrong, add <code>print(\"DEBUG average:\", average)</code> after the math to see the real value."
    }
  ],

  // ------------------------------------------------------------------
  // AI CODE REVIEW
  // request:      what someone typed into an AI chatbot
  // requirements: from the assignment (the code is judged against these)
  // issues.lines: 1-based line numbers to highlight when the issue appears
  // Every example must run without an error but miss real requirements.
  // ------------------------------------------------------------------
  aiReview: [
    {
      title: "The profile card",
      section: "Assignment Section 5",
      request: "Write a Python script that prints a profile card for a user.",
      requirements: [
        "Asks for five things: name, hometown, hobby, fun fact, and birth year",
        "Computes the age from the birth year and does not ask for the age directly",
        "Prints the card using f-strings",
        "Lines up the labels so the card looks clean"
      ],
      code: 'name = input("What is your name? ")\nhometown = input("Where are you from? ")\nhobby = input("What is your favorite hobby? ")\nfun_fact = input("Tell me a fun fact about yourself: ")\nage = input("How old are you? ")\n\nprint("╔══════════════════════════════╗")\nprint("      PROFILE: " + name.upper())\nprint("╚══════════════════════════════╝")\nprint("Hometown: " + hometown)\nprint("Hobby: " + hobby)\nprint("Fun fact: " + fun_fact)\nprint("Age: " + age)',
      testInput: "Dani Brooks\nAsheville, NC\nPottery\nI have two pet rabbits.\n29",
      sampleOutput: "╔══════════════════════════════╗\n      PROFILE: DANI BROOKS\n╚══════════════════════════════╝\nHometown: Asheville, NC\nHobby: Pottery\nFun fact: I have two pet rabbits.\nAge: 29",
      issues: [
        {
          lines: [5, 13],
          title: "It asks for the age instead of computing it",
          detail: "The assignment asks for the <strong>birth year</strong> and has you calculate the age. The AI did not know this, because the request did not say it."
        },
        {
          lines: [8, 10, 11, 12, 13],
          title: "It uses + instead of f-strings",
          detail: "This code works, but the assignment asks for f-strings. Also, when <code>age</code> becomes a number, <code>\"Age: \" + age</code> will cause a <strong>TypeError</strong>."
        },
        {
          lines: [10, 11, 12, 13],
          title: "The labels do not line up",
          detail: "In the sample output, the values start in different columns. Add spaces after the shorter labels to line them up."
        }
      ],
      strengths: [
        "The variable names are clear and descriptive, such as <code>fun_fact</code> and <code>hometown</code>.",
        "The code runs without an error.",
        "Using <code>.upper()</code> on the name is a nice detail."
      ],
      followUp: "This code runs, and it looks good. Why would it still lose points? What could you add to the request so the AI gets closer the first time?"
    },
    {
      title: "The receipt",
      section: "Assignment Section 4",
      request: "Make me a Python receipt for 3 wireless earbuds at $24.50 each.",
      requirements: [
        "Stores the item, price, and quantity in variables, with no input()",
        "<strong>Computes</strong> the total from the variables",
        "Shows money with two decimal places",
        "Uses a clean, labeled layout"
      ],
      code: 'item = "Wireless earbuds"\nprice = 24.5\nquantity = 3\ntotal = 73.5\n\nprint("===========================")\nprint("         RECEIPT")\nprint("===========================")\nprint(f"Item:      {item}")\nprint(f"Price:     ${price}")\nprint(f"Quantity:  {quantity}")\nprint("---------------------------")\nprint(f"Total:     ${total}")\nprint("===========================")',
      sampleOutput: "===========================\n         RECEIPT\n===========================\nItem:      Wireless earbuds\nPrice:     $24.5\nQuantity:  3\n---------------------------\nTotal:     $73.5\n===========================",
      issues: [
        {
          lines: [4],
          title: "The total is typed in, not computed",
          detail: "<code>total = 73.5</code> is correct today. If you change <code>quantity</code> to 2, the receipt still says $73.5. The line should be <code>total = price * quantity</code>."
        },
        {
          lines: [10, 13],
          title: "Money shows only one decimal place",
          detail: "<code>$24.5</code> and <code>$73.5</code> look wrong on a receipt. <code>{price:.2f}</code> and <code>{total:.2f}</code> show <code>$24.50</code> and <code>$73.50</code>."
        }
      ],
      strengths: [
        "It uses f-strings for every line with a value.",
        "It does not use input(), as the section requires.",
        "The labels line up neatly."
      ],
      followUp: "The total is correct. Does it matter how the code got there? How would you test whether a total is really computed?"
    },
    {
      title: "Two numbers, one result",
      section: "Assignment Section 3",
      request: "Write Python that asks for two numbers and multiplies them.",
      requirements: [
        "Asks for two numbers with two separate inputs",
        "Converts both numbers to <strong>float</strong>",
        "Prints the result with an f-string",
        "Works with the assignment's example: 12.5 and 4"
      ],
      code: 'num1 = int(input("Enter first number: "))\nnum2 = int(input("Enter second number: "))\nresult = num1 * num2\nprint(f"{num1} × {num2} = {result}")',
      testInput: "12.5\n4",
      sampleOutput: "Enter first number: 6\nEnter second number: 7\n6 × 7 = 42",
      issues: [
        {
          lines: [1, 2],
          title: "It uses int() instead of float()",
          detail: "Run it with the assignment's example and type <code>12.5</code>. Python raises <code>ValueError: invalid literal for int() with base 10: '12.5'</code>. The AI tested only 6 and 7, so it never found this problem."
        }
      ],
      strengths: [
        "It converts each input on the same line that collects it.",
        "It uses an f-string for the result."
      ],
      followUp: "The AI tested its code with 6 and 7, and the code worked. Which test input would you try first, and why?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "Did you explain <em>why</em> Python printed each result, and not only <em>what</em> it printed? Your predictions are not graded. Your explanations are graded.", tag: "Read First" },
      { q: "Did you run the Read First code in a <strong>separate</strong> cell? If that code is in your script, the script stops with an error before your sections run.", tag: "Read First" },
      { q: "Did you convert <code>input()</code> with <code>int()</code> or <code>float()</code> before doing math?", tag: "TypeError" },
      { q: "Are you joining text and a number with <code>+</code>? Use <code>str()</code> or an f-string.", tag: "TypeError" },
      { q: "Is the variable spelled and capitalized the same way everywhere? <code>Name</code> and <code>name</code> are different.", tag: "NameError" },
      { q: "Is the variable created <em>above</em> the line that uses it?", tag: "NameError" },
      { q: "Is a <code>\"</code> or <code>)</code> missing on the line the error points to, or on the line above it?", tag: "SyntaxError" },
      { q: "Do you compute the age from the birth year instead of asking for it?", tag: "Sections 2 and 5" },
      { q: "Is your receipt total calculated, not typed in?", tag: "Section 4" },
      { q: "Does money show too many or too few decimal places? Use <code>:.2f</code>.", tag: "Formatting" },
      { q: "Is all of your code in <strong>one</strong> Colab cell, and did you run it from the top?", tag: "Colab" }
    ],
    submitChecklist: [
      "Your Read First answers are comments at the top of assignment-1.py: Task A has a prediction, the real output, and an explanation, and Task B has all four answers.",
      "The Read First practice code is not in your script, so the script runs without an error.",
      "All five sections are in one file, in order.",
      "Section 1 has one str, int, float, and bool, and each one is printed with type().",
      "Section 2 converts the birth year with int() and computes the age.",
      "Section 3 converts both numbers with float() and prints the result with an f-string.",
      "Section 4 computes total = price × quantity and shows money with .2f.",
      "Section 5 has five inputs, computes the age, uses f-strings, and lines up the labels.",
      "The file is named assignment-1.py, and it is on the assignment-1 branch.",
      "The pull request is open, and you copied its link (URL1).",
      "You recorded your video reflection and copied its link (URL2)."
    ]
  }
});

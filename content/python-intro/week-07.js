/*
  Python Intro — Week 7: Text Data and Modules
  --------------------------------------------
  Everything students see during this week's sessions lives in this file.
  MAINTAINING.md and week-01.js explain the structure and the rules.

  Rules for writing content (MAINTAINING.md has more detail):
  - Follow WRITING_STYLE.md. Most students are adults, and many are English
    language learners: use complete sentences, literal language, and full
    verb forms ("do not", not "don't") in explanations.
  - Only use Python that students have been taught by THIS week.
  - Run every snippet in real Python and paste the real output or traceback.
  - Write to students ("you"), because mentors share this screen.
  - Do not reuse the lesson's own examples. Students should apply ideas to new code.
  - Recorded outputs must be the same on every run: never record the output of
    datetime.now(), random, os.getcwd(), or os.listdir(). Slides may call them,
    because slide output is not recorded.

  Taught by the end of Week 7 (cumulative):
  Weeks 1-5: types, input/print, conversions, operators, f-strings, string
  methods, terminal and Git workflow, if/elif/else, lists, tuples,
  dictionaries, sets, for/while loops, range(), enumerate(), break/continue,
  loop patterns, list comprehensions, search and sort algorithms, sum(),
  min(), max(), sorted().
  Week 6: def, parameters and arguments, return, None, default values,
  keyword arguments, local and global scope, docstrings, main(),
  if __name__ == "__main__":, assert statements as tests for a function.
  Week 7: open() with "r", "w", "a"; the with statement; .read(),
  .readlines(), looping over a file line by line; .write() and "\n";
  csv.reader, next(reader), csv.writer, csv.DictReader, csv.DictWriter,
  newline=""; list(csv.DictReader(file)); import, from ... import, as;
  math, random (mentioned); os.getcwd(), os.path.exists(), os.path.join(),
  os.listdir(); datetime.now(), datetime(y, m, d), .strftime(), strptime();
  argparse (optional, final project only); when to import vs write your own;
  assert tests for a function that reads a file; bugs in file code that
  give no error message (a header row read as data, numbers read as strings,
  "w" used where "a" was needed).
  NOT taught yet: try/except (Week 8; shown in the lesson but deferred),
  pytest (Week 8), json, installing packages with pip (Weeks 8 and 9),
  pathlib, classes.

  Read First (graded, in read_first.txt): Task A is a top-score program with
  csv.reader, and Task B is a visitor log that uses "w". Do not use that code,
  data, or scenario anywhere in this file, and do not solve the tasks.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 7,
  title: "Text Data and Modules",
  environment: "VS Code and the terminal",

  objectives: [
    "Read from and write to .txt and .csv files with open() and the with statement",
    "Read a CSV file into a list of dictionaries and use each field by its header name",
    "Find bugs in file code that do not cause an error message, and write assert tests for a function that reads a file",
    "Import and use modules from the Python standard library (csv, os, datetime)",
    "Decide when to import an existing module and when to write your own code"
  ],

  beforeNextSession: [
    "Make sure your main branch is up to date: merge last week's pull request, and then run git pull origin main.",
    "Create an assignment-7 branch, and do your work in a week-7/assignment-7/ folder.",
    "Answer the Read First questions in read_first.txt. Explain why each bug happens. Your predictions are not graded.",
    "Finish the four warmups and mini_project.py. Commit the food_report.txt file that your program creates.",
    "Record your 3 to 5 minute video reflection.",
    "Submit both links in CTD Learns: your pull request (URL1) and your video (URL2).",
    "If you are stuck, post your error message in your class discussion channel on Slack."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, teach-<section id>,
  // predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["checkin", 5], ["teach-files", 10], ["predict", 10], ["teach-csv", 10],
      ["errorDetective", 10], ["teach-modules", 10], ["wrapup", 5]
    ],
    mid: [
      ["checkin", 5], ["teach-modules", 10], ["teach-assignment", 10],
      ["aiReview", 15], ["bugClinic", 15], ["wrapup", 5]
    ],
    late: [
      ["checkin", 5], ["teach-assignment", 10], ["bugClinic", 35], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // TEACH: concept slides. Each section can be its own block in the plan.
  // code  = starter code for the live editor (every snippet was run in Python 3.12)
  // files = data files the code can read; every run starts with fresh copies
  // ------------------------------------------------------------------
  slides: [
    {
      id: "files",
      title: "Reading and writing text files",
      slides: [
        {
          title: "Opening a file with a with block",
          points: [
            "<code>open(\"recipe.txt\", \"r\")</code> opens a file. The <code>\"r\"</code> means <strong>read</strong>.",
            "The <code>with</code> statement closes the file for you when the indented block ends.",
            "<code>.read()</code> gives you the whole file as one string."
          ],
          files: { "recipe.txt": "2 cups flour\n1 cup sugar\n3 eggs\n" },
          code: 'with open("recipe.txt", "r") as file:\n    content = file.read()\n\nprint(content)\nprint(type(content))',
          ask: "Line 4 is outside the <code>with</code> block. Is the file still open on line 4? Why does the code still work?",
          answer: "The file is closed on line 4. The code still works because <code>content</code> already stores the text as a string."
        },
        {
          title: "Reading a file line by line",
          points: [
            "A <code>for</code> loop over a file gives you one line at a time.",
            "Each line ends with a newline character, <code>\\n</code>. <code>print()</code> adds another one, so you see blank lines.",
            "<code>.strip()</code> removes the newline at the end of the line."
          ],
          files: { "recipe.txt": "2 cups flour\n1 cup sugar\n3 eggs\n" },
          code: 'line_number = 1\nwith open("recipe.txt", "r") as file:\n    for line in file:\n        print(f"{line_number}: {line.strip()}")\n        line_number += 1',
          ask: "Remove <code>.strip()</code> from line 4 and run the code again. What changes?",
          answer: "A blank line appears after each line. Each line already ends with <code>\\n</code>, and <code>print()</code> adds a second newline."
        },
        {
          title: "Writing to a file: \"w\" and \"a\"",
          table: {
            head: ["Mode", "Name", "What it does"],
            rows: [
              ["<code>\"r\"</code>", "Read", "Reads the file. The file must exist."],
              ["<code>\"w\"</code>", "Write", "Creates the file, or <strong>erases</strong> everything in it first"],
              ["<code>\"a\"</code>", "Append", "Creates the file, or adds new text to the <strong>end</strong>"]
            ]
          },
          files: { "rainfall.txt": "Monday: 12 mm\n" },
          code: 'with open("rainfall.txt", "a") as file:\n    file.write("Tuesday: 4 mm\\n")\n\nwith open("rainfall.txt", "r") as file:\n    print(file.read())',
          ask: "Change <code>\"a\"</code> to <code>\"w\"</code> on line 1 and run the code again. What happened to Monday?",
          answer: "Monday is gone. The <code>\"w\"</code> mode erased the file before it wrote Tuesday. Python does not warn you when this happens."
        },
        {
          title: "write() does not add a newline",
          points: [
            "<code>print()</code> adds a newline at the end automatically. <code>.write()</code> does not.",
            "Add <code>\\n</code> at the end of each string that should be its own line.",
            "The editor shows the files that your program creates. Open <code>shopping.txt</code> after you run the code."
          ],
          code: 'with open("shopping.txt", "w") as file:\n    file.write("apples")\n    file.write("rice")\n    file.write("milk\\n")\n\nwith open("shopping.txt", "r") as file:\n    print(file.read())',
          ask: "The list should have three lines. What do you add to lines 2 and 3?",
          answer: "Add <code>\\n</code> at the end of each string: <code>file.write(\"apples\\n\")</code> and <code>file.write(\"rice\\n\")</code>."
        }
      ]
    },
    {
      id: "csv",
      title: "CSV files and lists of dictionaries",
      slides: [
        {
          title: "csv.reader: each row is a list",
          points: [
            "A <strong>CSV</strong> file stores a table as text. Each line is a row, and commas separate the values.",
            "The first line is usually the <strong>header</strong>. It holds the column names.",
            "<code>import csv</code> gives you the <code>csv</code> module. <code>csv.reader</code> gives you each row as a list of strings.",
            "<code>next(reader)</code> reads one row and moves past it. Use it to skip the header."
          ],
          files: { "plants.csv": "plant,room,water_days\nFern,Bathroom,3\nCactus,Office,14\nBasil,Kitchen,2\nPothos,Bedroom,7\n" },
          code: 'import csv\n\nwith open("plants.csv", "r") as file:\n    reader = csv.reader(file)\n    for row in reader:\n        print(row)',
          ask: "Which printed row would cause a problem if you tried to do math with <code>row[2]</code>?",
          answer: "The first row is the header, and <code>'water_days'</code> is not a number. Add <code>next(reader)</code> before the loop to skip it."
        },
        {
          title: "csv.DictReader: each row is a dictionary",
          points: [
            "<code>csv.DictReader</code> gives you each row as a <strong>dictionary</strong>.",
            "The keys come from the header, so you use each value by its column name: <code>row[\"plant\"]</code>.",
            "<code>DictReader</code> uses the header for the keys, so the header row does not appear in the loop."
          ],
          files: { "plants.csv": "plant,room,water_days\nFern,Bathroom,3\nCactus,Office,14\nBasil,Kitchen,2\nPothos,Bedroom,7\n" },
          code: 'import csv\n\nwith open("plants.csv", "r") as file:\n    reader = csv.DictReader(file)\n    for row in reader:\n        print(f"Water the {row[\'plant\']} every {row[\'water_days\']} days.")',
          ask: "Why is <code>row['water_days']</code> easier to read than <code>row[2]</code>?",
          answer: "The name tells you what the value is. You do not need to remember which number goes with which column."
        },
        {
          title: "Every value from a CSV is a string",
          points: [
            "<code>list(csv.DictReader(file))</code> reads the whole file into a <strong>list of dictionaries</strong>, one dictionary per row.",
            "Every value is a <strong>string</strong>, even when it looks like a number.",
            "Convert a value with <code>int()</code> or <code>float()</code> before you do math with it."
          ],
          files: { "plants.csv": "plant,room,water_days\nFern,Bathroom,3\nCactus,Office,14\nBasil,Kitchen,2\nPothos,Bedroom,7\n" },
          code: 'import csv\n\nwith open("plants.csv", "r") as file:\n    plants = list(csv.DictReader(file))\n\nprint(plants[0])\nprint(type(plants[0]["water_days"]))\n\ntotal = 0\nfor plant in plants:\n    total += int(plant["water_days"])\nprint("Total days:", total)',
          ask: "What happens if you remove <code>int()</code> from line 11? Predict first, and then run it.",
          answer: "Python raises a <code>TypeError</code>, because it cannot add a string to the number in <code>total</code>."
        },
        {
          title: "From a file to an answer",
          points: [
            "Most data programs follow the same steps: <strong>load</strong> the file, <strong>convert</strong> the numbers, <strong>filter</strong> the rows, and <strong>calculate</strong> a result.",
            "After you load the file, you work with an ordinary list of dictionaries. Everything from Weeks 4 and 5 still works."
          ],
          files: { "plants.csv": "plant,room,water_days\nFern,Bathroom,3\nCactus,Office,14\nBasil,Kitchen,2\nPothos,Bedroom,7\n" },
          code: 'import csv\n\nwith open("plants.csv", "r") as file:\n    plants = list(csv.DictReader(file))\n\nfor plant in plants:\n    plant["water_days"] = int(plant["water_days"])\n\nthirsty = [p["plant"] for p in plants if p["water_days"] <= 3]\nprint("Water often:", thirsty)',
          ask: "Change line 9 so it lists only the plants in the Office.",
          answer: "Use <code>[p[\"plant\"] for p in plants if p[\"room\"] == \"Office\"]</code>. The result is <code>['Cactus']</code>."
        },
        {
          title: "Test a function that reads a file",
          points: [
            "Put the loading code in a function that <strong>returns</strong> the list. Then you can test what the function returns.",
            "In Week 6, you wrote <code>assert</code> tests for functions. You can test a file-reading function in the same way.",
            "Check the number of rows, one text value, and one converted number.",
            "A good test fails when the code has a bug. Remove the conversion for a moment, and check that one test fails."
          ],
          files: { "plants.csv": "plant,room,water_days\nFern,Bathroom,3\nCactus,Office,14\nBasil,Kitchen,2\nPothos,Bedroom,7\n" },
          code: 'import csv\n\ndef load_plants(path):\n    plants = []\n    with open(path, "r") as file:\n        for row in csv.DictReader(file):\n            row["water_days"] = int(row["water_days"])\n            plants.append(row)\n    return plants\n\nplants = load_plants("plants.csv")\n\nassert len(plants) == 4\nassert plants[0]["plant"] == "Fern"\nassert plants[1]["water_days"] == 14\nprint("All tests passed.")',
          ask: "Remove <code>int()</code> from line 7 and run the code. Which test fails? Then change <code>14</code> on line 15 to <code>\"14\"</code>. Does that test still find the bug?",
          answer: "Line 15 fails, because <code>\"14\"</code> is not equal to the number <code>14</code>. With <code>\"14\"</code> in the test, the test passes even without <code>int()</code>. That test cannot fail, so it does not check the conversion."
        },
        {
          title: "Writing a CSV file",
          points: [
            "<code>csv.DictWriter</code> writes dictionaries as rows. The <code>fieldnames</code> list sets the columns and their order.",
            "<code>.writeheader()</code> writes the header row. <code>.writerows()</code> writes every dictionary in a list.",
            "Open the file with <code>newline=\"\"</code>. Without it, Windows shows an extra blank line after each row."
          ],
          code: 'import csv\n\nnew_plants = [\n    {"plant": "Mint", "room": "Kitchen", "water_days": 2},\n    {"plant": "Aloe", "room": "Office", "water_days": 10},\n]\n\nwith open("new_plants.csv", "w", newline="") as file:\n    writer = csv.DictWriter(file, fieldnames=["plant", "room", "water_days"])\n    writer.writeheader()\n    writer.writerows(new_plants)\n\nwith open("new_plants.csv", "r") as file:\n    print(file.read())',
          ask: "What would happen to the file if you deleted line 10?",
          answer: "The file would have only the two data rows and no header. A <code>DictReader</code> would then use the Mint row as the header."
        }
      ]
    },
    {
      id: "modules",
      title: "Modules: os and datetime",
      slides: [
        {
          title: "Importing a module",
          points: [
            "A <strong>module</strong> is a file of Python code that you can use in your program. The <strong>standard library</strong> is the set of modules that comes with Python.",
            "<code>import math</code> imports the whole module. You write <code>math.</code> before each function.",
            "<code>from math import ceil</code> imports one function. You use it without <code>math.</code>.",
            "<code>import math as m</code> gives the module a shorter name."
          ],
          code: 'import math\nfrom math import ceil\n\nprint(math.sqrt(49))\nprint(ceil(7 / 2))',
          ask: "Why does line 5 work without <code>math.</code> before <code>ceil</code>?",
          answer: "Line 2 imports <code>ceil</code> by name. Line 1 imports only the name <code>math</code>, so <code>sqrt</code> still needs <code>math.</code> in front of it."
        },
        {
          title: "Checking and building paths with os",
          points: [
            "<code>os.path.exists(path)</code> returns True if the file or folder exists. Check it <strong>before</strong> you open a file.",
            "<code>os.path.join()</code> builds a path from its parts. It uses <code>/</code> on Mac and Linux and <code>\\</code> on Windows.",
            "In this example, the file is in a folder named <code>data</code>."
          ],
          files: { "data/rooms.csv": "room,size\nKitchen,12\nOffice,9\n" },
          code: 'import os\n\npath = os.path.join("data", "rooms.csv")\nprint(path)\n\nif os.path.exists(path):\n    print("Found the file.")\nelse:\n    print("The file is missing.")\n\nprint(os.path.exists("rooms.csv"))',
          ask: "Line 11 prints <code>False</code>. Why?",
          answer: "Python looks for <code>rooms.csv</code> in the current folder, but the file is inside the <code>data</code> folder."
        },
        {
          title: "Relative paths start where you run Python",
          points: [
            "A <strong>relative path</strong>, such as <code>../data/expenses.csv</code>, starts at the <strong>working directory</strong>. That is the folder your terminal is in when you run Python.",
            "<code>..</code> means the parent folder: one level up.",
            "<code>os.getcwd()</code> prints the working directory. Use it when Python cannot find a file.",
            "In the terminal, use <code>cd</code> to go to your <code>assignment-7</code> folder before you run your program."
          ],
          files: { "../data/expenses.csv": "date,category,description,amount\n2024-03-01,Food,Grocery store,54.30\n" },
          code: 'import os\n\nprint(os.getcwd())\nprint(os.path.exists("../data/expenses.csv"))\nprint(os.path.exists("data/expenses.csv"))',
          ask: "Your terminal is in <code>python-intro-homework</code>, and you run <code>python week-7/assignment-7/mini_project.py</code>. Does <code>../data/expenses.csv</code> work?",
          answer: "No. Python starts from <code>python-intro-homework</code>, so <code>..</code> is the folder above your repository. Run <code>cd week-7/assignment-7</code> first, and then <code>python mini_project.py</code>."
        },
        {
          title: "Dates with datetime",
          points: [
            "<code>from datetime import datetime</code> imports the <code>datetime</code> type from the <code>datetime</code> module. The two names are the same.",
            "<code>datetime.now()</code> gives the current date and time. <code>datetime.strptime()</code> reads a date from a string.",
            "<code>.strftime()</code> turns a date into a string. Codes that start with <code>%</code> choose each part."
          ],
          table: {
            head: ["Code", "Meaning", "Example"],
            rows: [
              ["<code>%B</code>", "Full month name", "July"],
              ["<code>%d</code>", "Day of the month, two digits", "04"],
              ["<code>%Y</code>", "Four-digit year", "2025"],
              ["<code>%m</code>", "Month as a number", "07"],
              ["<code>%M</code>", "Minute (not the month)", "30"]
            ]
          },
          code: 'from datetime import datetime\n\nmove_in = datetime.strptime("2025-07-04", "%Y-%m-%d")\nprint(move_in.strftime("%B %d, %Y"))\nprint(move_in.strftime("%m/%d/%Y"))\n\ntoday = datetime.now()\nprint(today.strftime("Today is %B %d, %Y."))',
          ask: "Line 8 prints a different date every day. Which format string prints a date like \"March 15, 2026\"?",
          answer: "<code>\"%B %d, %Y\"</code> prints the full month name, the day, a comma, and the four-digit year."
        },
        {
          title: "Import a module or write your own?",
          table: {
            head: ["Order", "Where to look", "Example"],
            rows: [
              ["1", "The standard library. It comes with Python, and you do not install anything.", "Dates (<code>datetime</code>), CSV files (<code>csv</code>), paths (<code>os</code>)"],
              ["2", "A well-known package from PyPI. You install it with <code>pip</code>. You will do this in Weeks 8 and 9.", "Web requests (<code>requests</code>)"],
              ["3", "Your own code, when the task is small or specific to your program", "Filtering a list of expenses by category"]
            ]
          },
          points: [
            "Before you use a package from PyPI, check when it was last updated, how many people use it, how good its documentation is, and its license."
          ],
          ask: "You need the full name of the current month. You also need the total of all Food expenses. Which task uses a module, and which task uses your own code?",
          answer: "The month name uses <code>datetime</code>, because dates have many rules. The Food total is a short loop, so you write that code yourself."
        }
      ]
    },
    {
      id: "assignment",
      title: "This week's assignment",
      slides: [
        {
          title: "Assignment 7 at a glance",
          points: [
            "The data files are in <code>week-7/data/</code>. Your code is in <code>week-7/assignment-7/</code>, so the paths start with <code>../data/</code>.",
            "Run each file from the <code>assignment-7</code> folder."
          ],
          table: {
            head: ["File", "What it does"],
            rows: [
              ["<code>read_first.txt</code>", "Your answers for Read First Tasks A and B: predict, run, explain, and fix two short programs"],
              ["<code>warmup1.py</code>", "Reads <code>notes.txt</code> line by line in a <code>with</code> block and prints each line with its number"],
              ["<code>warmup2.py</code>", "Defines <code>load_students(path)</code>, which reads <code>students.csv</code> with <code>csv.DictReader</code>, converts each score to an <code>int</code>, and returns the list. Then it tests the list with at least three <code>assert</code> statements and prints each name and score."],
              ["<code>warmup3.py</code>", "Uses <code>os.getcwd()</code>, <code>os.path.exists()</code>, and <code>os.path.join()</code>"],
              ["<code>warmup4.py</code>", "Prints today's date with <code>datetime.now()</code> and <code>.strftime()</code>"],
              ["<code>mini_project.py</code>", "Reads <code>expenses.csv</code> and writes <code>food_report.txt</code>"]
            ]
          },
          ask: "Warmup 1 asks for line numbers that start at 1. What is one way to count the lines?",
          answer: "Create a counter, such as <code>line_number = 1</code>, before the loop, and add 1 at the end of each pass through the loop."
        },
        {
          title: "The Expense Report Generator",
          steps: [
            "Check that <code>../data/expenses.csv</code> exists with <code>os.path.exists()</code>. If it does not exist, print an error message and stop.",
            "Read the file into a list of dictionaries with <code>csv.DictReader</code>.",
            "Convert each <code>amount</code> to a <code>float</code>.",
            "Keep only the rows where <code>category</code> is <code>\"Food\"</code>.",
            "Calculate the total amount spent on Food.",
            "Write the report to <code>food_report.txt</code>. Remember <code>\\n</code> at the end of each line."
          ],
          lang: "text",
          code: "Food Expense Report — generated March 15, 2026\n2024-03-01: $54.30\n2024-03-03: $8.75\n...\nTotal: $185.65",
          note: "The report above shows the structure. Your date is the day you run the program, and your rows come from the data file.",
          ask: "Which step must happen before you open the CSV file?",
          answer: "Step 1. Check that the file exists with <code>os.path.exists()</code> first, and then open it."
        },
        {
          title: "Submitting Assignment 7",
          steps: [
            "Merge last week's pull request if it was successful. Then run <code>git checkout main</code> and <code>git pull origin main</code>.",
            "Run <code>git checkout -b assignment-7</code> to create your branch.",
            "Save your files, including <code>read_first.txt</code>, in <code>week-7/assignment-7/</code>. Run <code>mini_project.py</code> so that it creates <code>food_report.txt</code>.",
            "Run <code>git add .</code>, <code>git commit -m \"your message\"</code>, and <code>git push origin assignment-7</code>.",
            "On GitHub, open a pull request from <code>assignment-7</code> into <code>main</code> on your own fork.",
            "Submit the pull request link (URL1) and your video link (URL2) in CTD Learns."
          ],
          ask: "Your program creates <code>food_report.txt</code>. Do you commit that file too?",
          answer: "Yes. The assignment asks you to include <code>food_report.txt</code> to show your output. <code>git add .</code> adds it."
        }
      ]
    }
  ],

  // ------------------------------------------------------------------
  // PREDICT-THEN-CHECK
  // code:   the snippet students read before running anything
  // input:  optional, what the user types when input() runs
  // files:  data files the code reads
  // output: the real output, exactly as Python prints it
  // ------------------------------------------------------------------
  predict: [
    {
      title: "Two settings",
      concept: "The \"w\" mode",
      code: 'with open("settings.txt", "w") as file:\n    file.write("font_size=14\\n")\n\nwith open("settings.txt", "w") as file:\n    file.write("theme=dark\\n")\n\nwith open("settings.txt", "r") as file:\n    print(file.read())',
      output: "theme=dark",
      explain: [
        "Line 1 creates <code>settings.txt</code> and writes the font size.",
        "Line 4 opens the same file with <code>\"w\"</code> again. The <code>\"w\"</code> mode erases the file first, so the font size is gone.",
        "Python does not warn you when <code>\"w\"</code> erases a file. Choose the mode on purpose every time you open a file."
      ]
    },
    {
      title: "One long line",
      concept: "write() and \\n",
      code: 'with open("todo.txt", "w") as file:\n    file.write("buy stamps")\n    file.write("call the bank")\n\nwith open("todo.txt", "r") as file:\n    print(file.read())',
      output: "buy stampscall the bank",
      explain: [
        "<code>.write()</code> writes exactly the text you give it, and nothing more.",
        "Neither string ends with <code>\\n</code>, so the second task starts right after the first one, on the same line.",
        "Write <code>\"buy stamps\\n\"</code> to put each task on its own line."
      ]
    },
    {
      title: "Double the order",
      concept: "CSV values are strings",
      files: { "orders.csv": "item,qty\npens,3\npaper,2\n" },
      code: 'import csv\n\nwith open("orders.csv", "r") as file:\n    orders = list(csv.DictReader(file))\n\nprint(orders[0]["qty"] * 2)\nprint(int(orders[0]["qty"]) * 2)',
      output: "33\n6",
      explain: [
        "<code>orders[0][\"qty\"]</code> is the string <code>\"3\"</code>, because every value from a CSV file is a string.",
        "A string times 2 repeats the string, so line 6 prints <code>33</code>.",
        "Line 7 converts the value with <code>int()</code> first, so it prints <code>6</code>."
      ]
    },
    {
      title: "The double-spaced menu",
      concept: "Lines end with \\n",
      files: { "menu.txt": "Tacos\nSoup\nSalad\n" },
      code: 'with open("menu.txt", "r") as file:\n    for line in file:\n        print(line)',
      output: "Tacos\n\nSoup\n\nSalad",
      explain: [
        "Each line from the file ends with <code>\\n</code>, for example <code>\"Tacos\\n\"</code>.",
        "<code>print()</code> adds its own newline, so each line ends with two newlines, and a blank line appears.",
        "<code>print(line.strip())</code> removes the extra blank lines."
      ]
    },
    {
      title: "A list of lines",
      concept: ".readlines()",
      files: { "menu.txt": "Tacos\nSoup\nSalad\n" },
      code: 'with open("menu.txt", "r") as file:\n    lines = file.readlines()\n\nprint(len(lines))\nprint(lines)',
      output: "3\n['Tacos\\n', 'Soup\\n', 'Salad\\n']",
      explain: [
        "<code>.readlines()</code> returns a list with one string for each line.",
        "The file has three lines, so the list has three items.",
        "Each string still ends with <code>\\n</code>. Python shows it as <code>\\n</code> inside a list."
      ]
    },
    {
      title: "Date formats",
      concept: "strftime() codes",
      code: 'from datetime import datetime\n\nrent_due = datetime(2025, 3, 7)\nprint(rent_due.strftime("%B %d, %Y"))\nprint(rent_due.strftime("%m/%d/%y"))\nprint(rent_due.strftime("%d %b"))',
      output: "March 07, 2025\n03/07/25\n07 Mar",
      explain: [
        "<code>%B</code> is the full month name, and <code>%d</code> is the day with two digits, so the day is <code>07</code>.",
        "<code>%m</code> is the month as a number. A lowercase <code>%y</code> gives a two-digit year, <code>25</code>.",
        "<code>%b</code> is the short month name. Uppercase and lowercase codes mean different things."
      ]
    },
    {
      title: "Where is the file?",
      concept: "os.path",
      files: { "data/prices.csv": "item,price\ntea,2.50\n" },
      code: 'import os\n\nprint(os.path.exists("prices.csv"))\npath = os.path.join("data", "prices.csv")\nprint(path)\nprint(os.path.exists(path))',
      output: "False\ndata/prices.csv\nTrue",
      explain: [
        "The file is inside the <code>data</code> folder, so <code>\"prices.csv\"</code> alone does not find it.",
        "<code>os.path.join()</code> builds the path <code>data/prices.csv</code>. On Windows, it shows <code>data\\prices.csv</code>.",
        "That path points to the right place, so the last line prints <code>True</code>."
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
      title: "The missing notes",
      files: { "../data/notes.txt": "Bring a charger.\nAsk about the deadline.\n" },
      code: 'with open("data/notes.txt", "r") as file:\n    for line in file:\n        print(line.strip())',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 1, in <module>\n    with open("data/notes.txt", "r") as file:\n         ^^^^^^^^^^^^^^^^^^^^^^^^^^^\nFileNotFoundError: [Errno 2] No such file or directory: \'data/notes.txt\'',
      where: 1,
      what: "FileNotFoundError",
      why: "The <code>data</code> folder is one level <strong>up</strong> from the folder where the program runs. The path needs <code>../</code> at the start.",
      fix: 'with open("../data/notes.txt", "r") as file:\n    for line in file:\n        print(line.strip())',
      takeaway: "When Python cannot find a file, print <code>os.getcwd()</code> to see where Python is looking. Then check the path from that folder."
    },
    {
      title: "Adding up the bills",
      files: { "bills.csv": "bill,amount\nPhone,45.00\nInternet,60.00\nWater,30.50\n" },
      code: 'import csv\n\nwith open("bills.csv", "r") as file:\n    bills = list(csv.DictReader(file))\n\ntotal = 0\nfor bill in bills:\n    total += bill["amount"]\nprint(f"Total: ${total:.2f}")',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 8, in <module>\n    total += bill["amount"]\nTypeError: unsupported operand type(s) for +=: \'int\' and \'str\'',
      where: 8,
      what: "TypeError",
      why: "<code>bill[\"amount\"]</code> is the string <code>\"45.00\"</code>. Every value from <code>csv.DictReader</code> is a string, and Python cannot add a string to the number <code>total</code>.",
      fix: 'import csv\n\nwith open("bills.csv", "r") as file:\n    bills = list(csv.DictReader(file))\n\ntotal = 0\nfor bill in bills:\n    total += float(bill["amount"])\nprint(f"Total: ${total:.2f}")',
      takeaway: "Convert CSV values with <code>float()</code> or <code>int()</code> before you do math. This is the most common bug in this week's mini-project."
    },
    {
      title: "The capital letter",
      files: { "donations.csv": "Donor,Amount\nRivera,25\nChen,40\nOkafor,15\n" },
      code: 'import csv\n\ndef total_donations(rows):\n    total = 0\n    for row in rows:\n        total += int(row["amount"])\n    return total\n\nwith open("donations.csv", "r") as file:\n    donations = list(csv.DictReader(file))\n\nprint(total_donations(donations))',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 12, in <module>\n    print(total_donations(donations))\n          ^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File "main.py", line 6, in total_donations\n    total += int(row["amount"])\n                 ~~~^^^^^^^^^^\nKeyError: \'amount\'',
      where: 6,
      what: "KeyError",
      why: "The message shows only <code>'amount'</code>, which is confusing. A <code>KeyError</code> means the dictionary has no key with that exact name. The header in the file is <code>Amount</code>, with a capital A, and keys are case-sensitive.",
      fix: 'import csv\n\ndef total_donations(rows):\n    total = 0\n    for row in rows:\n        total += int(row["Amount"])\n    return total\n\nwith open("donations.csv", "r") as file:\n    donations = list(csv.DictReader(file))\n\nprint(total_donations(donations))',
      takeaway: "When you get a <code>KeyError</code> with a CSV file, print one row, for example <code>print(donations[0])</code>. Then copy the key exactly as it appears."
    },
    {
      title: "The one-line report",
      silent: true,
      files: { "trips.csv": "date,category,amount\n2024-03-02,Transport,35.00\n2024-03-03,Food,8.75\n2024-03-06,Transport,40.25\n" },
      code: 'import csv\n\nwith open("trips.csv", "r") as file:\n    rows = list(csv.DictReader(file))\n\nfor row in rows:\n    if row["category"] == "Transport":\n        with open("transport.txt", "w") as report:\n            report.write(f"{row[\'date\']}: ${row[\'amount\']}\\n")\n\nwith open("transport.txt", "r") as report:\n    print(report.read())',
      traceback: '2024-03-06: $40.25',
      expected: "The report should have two lines: one for 2024-03-02 and one for 2024-03-06.",
      where: 8,
      what: "No error, but the answer is wrong",
      why: "Line 8 opens the file with <code>\"w\"</code> inside the loop. Each time the loop finds a Transport row, <code>\"w\"</code> erases the file. Only the last row is left.",
      fix: 'import csv\n\nwith open("trips.csv", "r") as file:\n    rows = list(csv.DictReader(file))\n\nwith open("transport.txt", "w") as report:\n    for row in rows:\n        if row["category"] == "Transport":\n            report.write(f"{row[\'date\']}: ${row[\'amount\']}\\n")\n\nwith open("transport.txt", "r") as report:\n    print(report.read())',
      takeaway: "Open the output file <strong>once</strong>, before the loop. Then write inside the loop."
    },
    {
      title: "The read-only journal",
      files: { "journal.txt": "Day 1: I opened my first file.\n" },
      code: 'with open("journal.txt", "r") as file:\n    file.write("Day 2: I wrote to a file.\\n")',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 2, in <module>\n    file.write("Day 2: I wrote to a file.\\n")\nio.UnsupportedOperation: not writable',
      where: 2,
      what: "io.UnsupportedOperation",
      why: "This error type has an unusual name. The file was opened with <code>\"r\"</code>, which means read only, so Python cannot write to it.",
      fix: 'with open("journal.txt", "a") as file:\n    file.write("Day 2: I wrote to a file.\\n")\n\nwith open("journal.txt", "r") as file:\n    print(file.read())',
      takeaway: "The mode decides what you can do with the file. Use <code>\"a\"</code> to add to the end, and use <code>\"w\"</code> only when you want to replace everything."
    },
    {
      title: "The empty amount",
      files: { "groceries.csv": "item,price\nrice,4.25\nbeans,\nonions,2.10\n" },
      code: 'import csv\n\nwith open("groceries.csv", "r") as file:\n    items = list(csv.DictReader(file))\n\ntotal = 0\nfor item in items:\n    total += float(item["price"])\nprint(f"Total: ${total:.2f}")',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 8, in <module>\n    total += float(item["price"])\n             ^^^^^^^^^^^^^^^^^^^^\nValueError: could not convert string to float: \'\'',
      where: 8,
      what: "ValueError",
      why: "The beans row has no price, so <code>item[\"price\"]</code> is an empty string, <code>''</code>. <code>float()</code> cannot convert an empty string.",
      fix: 'import csv\n\nwith open("groceries.csv", "r") as file:\n    items = list(csv.DictReader(file))\n\ntotal = 0\nfor item in items:\n    if item["price"]:\n        total += float(item["price"])\nprint(f"Total: ${total:.2f}")',
      takeaway: "The two quotation marks at the end of the message show an empty value. Real data often has missing values, so look at the row in the file."
    },
    {
      title: "What time is it?",
      code: 'import datetime\n\ntoday = datetime.now()\nprint(today.strftime("%B %d, %Y"))',
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    today = datetime.now()\n            ^^^^^^^^^^^^\nAttributeError: module \'datetime\' has no attribute \'now\'',
      where: 3,
      what: "AttributeError",
      why: "This message is confusing, because <code>datetime.now()</code> does exist. The <code>datetime</code> <strong>module</strong> contains a type that is also named <code>datetime</code>, and <code>now()</code> belongs to that type.",
      fix: 'from datetime import datetime\n\ntoday = datetime.now()\nprint(today.strftime("%B %d, %Y"))',
      takeaway: "<code>from datetime import datetime</code> imports the type, so <code>datetime.now()</code> works. With <code>import datetime</code>, you would write <code>datetime.datetime.now()</code>."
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
      title: "The food report",
      section: "Assignment Part 2",
      request: "Write Python that reads ../data/expenses.csv and writes the Food expenses and their total to food_report.txt.",
      requirements: [
        "Checks that the CSV file exists with <code>os.path.exists()</code> before it opens the file",
        "Reads the file with <code>csv.DictReader</code> and converts each amount with <code>float()</code>",
        "First line: <code>Food Expense Report — generated</code> and today's date, such as March 15, 2026",
        "One line per Food expense, <code>date: $amount</code>, and a last line <code>Total: $</code> with two decimal places"
      ],
      files: { "../data/expenses.csv": "date,category,description,amount\n2024-03-01,Food,Grocery store,54.30\n2024-03-02,Transport,Bus pass,35.00\n2024-03-03,Food,Coffee shop,8.75\n2024-03-04,Utilities,Electric bill,72.10\n2024-03-05,Food,Farmers market,42.00\n2024-03-06,Transport,Gas,40.25\n2024-03-07,Food,Restaurant,67.20\n2024-03-08,Entertainment,Movie tickets,24.00\n2024-03-09,Food,Bakery,13.40\n" },
      code: 'import csv\n\nexpenses = []\nwith open("../data/expenses.csv", "r") as file:\n    reader = csv.DictReader(file)\n    for row in reader:\n        expenses.append(row)\n\nfood_total = 0\nwith open("food_report.txt", "w") as report:\n    report.write("Food Expense Report")\n    for row in expenses:\n        if row["category"] == "Food":\n            amount = float(row["amount"])\n            food_total += amount\n            report.write(f"{row[\'date\']}: ${amount:.2f}")\n    report.write(f"Total: ${food_total:.2f}")\n\nprint("Report saved to food_report.txt")',
      sampleOutput: "Report saved to food_report.txt",
      issues: [
        {
          lines: [1, 4],
          title: "It does not check that the file exists",
          detail: "The assignment asks you to check the file with <code>os.path.exists()</code> before you open it, and to print an error message if it is missing. This code does not import <code>os</code> at all."
        },
        {
          lines: [11],
          title: "The first line has no date",
          detail: "The first line must end with \"generated\" and today's date in the format \"Month DD, YYYY\". Use <code>datetime.now().strftime(\"%B %d, %Y\")</code>."
        },
        {
          lines: [11, 16, 17],
          title: "Everything is on one line",
          detail: "None of the <code>write()</code> calls ends with <code>\\n</code>. Open <code>food_report.txt</code> in the editor: the whole report is one long line, such as <code>Food Expense Report2024-03-01: $54.30...</code>."
        }
      ],
      strengths: [
        "It uses <code>csv.DictReader</code> and uses each value by its column name.",
        "It converts each amount with <code>float()</code> before it adds the amount to the total.",
        "The total is calculated, not typed in, and it shows two decimal places.",
        "Both files are opened with <code>with</code> blocks."
      ],
      followUp: "The program prints \"Report saved\", and it runs without an error. Why is that message not enough to show that the program works? What would you check?"
    },
    {
      title: "The student loader",
      section: "Assignment Warmup 2",
      request: "Write a Python function load_students(path) that reads ../data/students.csv with csv.DictReader and returns a list. Add three assert tests, and then print each name and score.",
      requirements: [
        "A function <code>load_students(path)</code> uses <code>csv.DictReader</code> and <strong>returns</strong> a list of dictionaries",
        "Inside the function, each <code>score</code> is converted to an <code>int</code>",
        "At least three <code>assert</code> tests: the number of students, the first name, and the first score as the <strong>number</strong> <code>88</code>",
        "Prints each student's name and score on one line"
      ],
      files: { "../data/students.csv": "name,subject,score\nJazmine,Math,88\nLuis,Science,74\nSara,History,91\nMarcus,Math,83\nPriya,Art,95\n" },
      code: 'import csv\n\ndef load_students(path):\n    students = []\n    with open(path, "r") as file:\n        reader = csv.DictReader(file)\n        for row in reader:\n            students.append(row)\n    return students\n\nstudents = load_students("../data/students.csv")\n\nassert len(students) == 5\nassert students[0]["name"] == "Jazmine"\nassert students[0]["score"] == "88"\n\nfor student in students:\n    print(f"{student[\'name\']}: {student[\'score\']}")',
      sampleOutput: "Jazmine: 88\nLuis: 74\nSara: 91\nMarcus: 83\nPriya: 95",
      issues: [
        {
          lines: [7, 8],
          title: "The score is never converted to an int",
          detail: "The function adds each row exactly as <code>csv.DictReader</code> reads it, so every score is still a string. The assignment asks you to convert <code>score</code> with <code>int()</code> inside the function."
        },
        {
          lines: [15],
          title: "This test cannot fail",
          detail: "The test compares the score with the string <code>\"88\"</code>. It passes when the conversion is missing, so it cannot find the bug in issue 1. The assignment asks you to check for the number <code>88</code>: <code>assert students[0][\"score\"] == 88</code>."
        }
      ],
      strengths: [
        "The function returns the list. It does not print inside the function.",
        "It uses <code>csv.DictReader</code> and the column names <code>name</code> and <code>score</code>.",
        "The count test expects 5 rows. The header row is not a student, so 5 is correct.",
        "All three tests pass, and the printed output looks right."
      ],
      followUp: "All three tests pass, and the output looks right. Why is that not enough? How can you check that your tests can fail?"
    },
    {
      title: "The numbered notes",
      section: "Assignment Warmup 1",
      request: "Print each line of ../data/notes.txt with its line number in Python.",
      requirements: [
        "Opens the file in a <code>with</code> block",
        "Reads the file line by line",
        "Numbers each line, starting at Line 1",
        "Uses <code>.strip()</code> to remove the newline at the end of each line"
      ],
      files: { "../data/notes.txt": "Files keep data after a program ends.\nA with block closes the file for you.\nThe strip() method removes the newline.\n" },
      code: 'file = open("../data/notes.txt", "r")\nlines = file.readlines()\nfor i in range(len(lines)):\n    print(f"Line {i}: {lines[i]}")\nfile.close()',
      sampleOutput: "Line 0: Files keep data after a program ends.\n\nLine 1: A with block closes the file for you.\n\nLine 2: The strip() method removes the newline.",
      issues: [
        {
          lines: [1, 5],
          title: "It does not use a with block",
          detail: "The code opens and closes the file by hand. The assignment asks for a <code>with</code> block, which closes the file automatically."
        },
        {
          lines: [3, 4],
          title: "The numbers start at 0",
          detail: "<code>range(len(lines))</code> starts at 0, so the first line is \"Line 0\". Use <code>i + 1</code> in the f-string, or use a counter that starts at 1."
        },
        {
          lines: [4],
          title: "There is a blank line after each line",
          detail: "Each line still ends with <code>\\n</code>. Use <code>lines[i].strip()</code>, as the assignment asks."
        }
      ],
      strengths: [
        "It uses the <code>../data/</code> path from the assignment.",
        "It closes the file with <code>file.close()</code>.",
        "The output uses the \"Line N:\" label."
      ],
      followUp: "This code has three problems, and the output shows two of them. Which problem can you find only by reading the code?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "In <code>read_first.txt</code>, did you explain <strong>why</strong> each bug happens, and not only what the program prints? Your predictions are not graded.", tag: "Read First" },
      { q: "Did you run each Read First program from your <code>assignment-7</code> folder, and write the real output next to your prediction?", tag: "Read First" },
      { q: "Does every <code>assert</code> in Warmup 2 fail when the code has a bug? A test such as <code>== \"88\"</code> passes without <code>int()</code>, so it cannot fail. Remove <code>int()</code> for a moment to check.", tag: "Warmup 2" },
      { q: "Does <code>load_students()</code> return the list? If it prints the rows and returns nothing, your tests receive <code>None</code>.", tag: "Warmup 2" },
      { q: "Did you convert <code>amount</code> with <code>float()</code> before you added it to the total? Every value from a CSV file is a string.", tag: "TypeError" },
      { q: "Is your terminal in the <code>assignment-7</code> folder when you run the program? Print <code>os.getcwd()</code> to check.", tag: "FileNotFoundError" },
      { q: "Does your program say the file is missing when it exists? Check the path from the folder where you run Python.", tag: "Paths" },
      { q: "Does each string that you write end with <code>\\n</code>?", tag: "write()" },
      { q: "Are you opening a file with <code>\"w\"</code> inside a loop? Open it once, before the loop.", tag: "\"w\" mode" },
      { q: "Does your key match the CSV header exactly, including capital letters? Print one row to check.", tag: "KeyError" },
      { q: "Did you use <code>%B %d, %Y</code>? <code>%m</code> is the month number, and <code>%M</code> is the minute.", tag: "strftime" },
      { q: "Did you write <code>from datetime import datetime</code> before you call <code>datetime.now()</code>?", tag: "AttributeError" },
      { q: "Does <code>os.path.exists()</code> run <strong>before</strong> you open the CSV file?", tag: "Mini-project" },
      { q: "Does the last line of your report show the total with two decimal places, such as <code>Total: $185.65</code>?", tag: "Mini-project" }
    ],
    submitChecklist: [
      "warmup1.py opens notes.txt in a with block, reads it line by line, and prints each line with its number and .strip().",
      "read_first.txt answers every question in Task A and Task B. Each explanation says why the bug happens, and each fix is written out.",
      "warmup2.py has a function load_students(path) that uses csv.DictReader, converts score with int(), and returns the list.",
      "warmup2.py has at least three assert tests (the number of students, the first name, and the first score as the number 88), runs without an AssertionError, and prints each name and score.",
      "warmup3.py uses os.getcwd(), os.path.exists() with the two messages, and os.path.join().",
      "warmup4.py prints today's date with datetime.now() and .strftime() in the format \"Month DD, YYYY\".",
      "mini_project.py checks that the file exists, reads it with csv.DictReader, converts amount with float(), and keeps only the Food rows.",
      "food_report.txt has the header line with today's date, one line per Food expense, and the total with two decimal places.",
      "You ran every file from the assignment-7 folder, and each one runs without an error.",
      "food_report.txt is committed with your code on the assignment-7 branch, and you pushed your last commit.",
      "The pull request is open, and you copied its link (URL1). It is not your repository home page.",
      "You recorded your video reflection and copied its link (URL2)."
    ]
  }
});

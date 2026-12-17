/*
  Python Intro — Week 8: Errors and Debugging
  -------------------------------------------
  Everything students see during this week's sessions lives in this file.
  Rules for writing content are in week-01.js and MAINTAINING.md.

  Taught by the end of Week 8 (cumulative):
  Weeks 1–7: types, input()/print(), conversion, operators, f-strings, string
  methods; the terminal, venv basics, local Git (branch, add, commit, push, PR);
  if/elif/else, truthy/falsy; lists, tuples, dicts (.get(), .items()), sets;
  for/while, break/continue, range(), enumerate(), list comprehensions,
  sorted()/min()/max()/sum()/len(); functions, return, default parameters,
  scope, docstrings, if __name__ == "__main__"; open() with "r"/"w"/"a" and
  with, csv.reader/csv.DictReader/csv.writer, os, datetime, import styles.
  Week 8: syntax errors vs runtime errors (exceptions), try/except/else/finally,
  specific exceptions, several exceptions in one tuple, "as e", raise,
  the common exceptions (ValueError, TypeError, KeyError, IndexError,
  FileNotFoundError, ZeroDivisionError, AttributeError), the logging module
  (DEBUG/INFO/WARNING/ERROR, basicConfig(level=...)), defensive programming
  (input validation, isinstance(), guard clauses, None checks), failing loudly
  vs silently, assert, graceful degradation and safe defaults ([] and ""),
  pip and PyPI, virtual environments, pip freeze > requirements.txt,
  pip install -r requirements.txt.
  NOT taught yet: requests and APIs (Week 9), JSON, custom exception classes,
  logging to files or custom log formats, the traceback module, classes, pytest.

*/
CTD.registerWeek({
  course: "python-intro",
  week: 8,
  title: "Errors and Debugging",
  environment: "VS Code and the terminal",

  objectives: [
    "Use try/except to catch specific exceptions and keep a program from crashing",
    "Validate input, use guard clauses, and check for None before using a value",
    "Make a script fail gracefully by returning safe defaults and logging errors",
    "Create a virtual environment, install a package with pip, and generate requirements.txt"
  ],

  beforeNextSession: [
    "If your Assignment 7 pull request was successful, merge it. Then run git pull origin main.",
    "Create an assignment-8 branch, and do your work in a week-8/assignment-8 folder.",
    "Finish the four warmups and the Defensive CSV Reader (mini_project.py).",
    "Push your branch and open a pull request into main in your own fork. This link is URL1.",
    "Record your 3 to 5 minute video reflection (URL2), and submit both links in CTD Learns.",
    "If you are stuck, post your error message in your class discussion channel on Slack."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, teach-<section id>,
  // predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["checkin", 5], ["teach-tryexcept", 10], ["predict", 10], ["teach-raise", 10],
      ["teach-defensive", 10], ["errorDetective", 10], ["wrapup", 5]
    ],
    mid: [
      ["checkin", 5], ["teach-graceful", 10], ["teach-venv", 10],
      ["aiReview", 15], ["bugClinic", 15], ["wrapup", 5]
    ],
    late: [
      ["checkin", 5], ["teach-graceful", 10], ["bugClinic", 35], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // TEACH: concept slides. Each section can be its own block in the plan.
  // code = starter code for the live editor (every snippet was run in Python 3.12)
  // ------------------------------------------------------------------
  slides: [
    {
      id: "tryexcept",
      title: "try and except",
      slides: [
        {
          title: "Two kinds of errors",
          points: [
            "A <strong>syntax error</strong> happens before the program starts. Python cannot read the code, so no line runs.",
            "A <strong>runtime error</strong> happens while the program runs. Python calls a runtime error an <strong>exception</strong>.",
            "This week is about exceptions. You will learn to catch them and respond with a clear message."
          ],
          code: 'print("Program started")\nseats = int("twelve")\nprint("Seats:", seats)',
          ask: "Line 1 printed before the error. What does that tell you about the error on line 2?",
          answer: "It is a runtime error. Python read the whole file and started to run it. The program stopped only when line 2 failed."
        },
        {
          title: "Catching an exception",
          points: [
            "Put the code that might fail inside a <code>try:</code> block.",
            "If an exception happens, Python skips the rest of the <code>try</code> block and runs the <code>except</code> block.",
            "Name the exception you expect, such as <code>except ValueError:</code>. Then Python still reports other errors."
          ],
          code: 'guests = input("How many guests? ")\ntry:\n    count = int(guests)\n    print(f"Setting {count} places at the table.")\nexcept ValueError:\n    print("Please type a whole number, such as 4.")\nprint("Done.")',
          inputs: "four",
          ask: "Run the code with <code>four</code>. Which line inside the <code>try</code> block did not run? Then change the input to 4 and run it again.",
          answer: "Line 4 did not run. When line 3 failed, Python went directly to the <code>except</code> block. With 4, the <code>except</code> block does not run."
        },
        {
          title: "Reading the message with as e",
          points: [
            "<code>except ValueError as e:</code> stores the exception in the variable <code>e</code>.",
            "When you print <code>e</code>, you see the same message that Python shows in a traceback.",
            "This message helps you and the user understand what went wrong, and the program does not crash."
          ],
          code: 'reading = input("Thermometer reading? ")\ntry:\n    degrees = float(reading)\n    print(f"Temperature: {degrees}")\nexcept ValueError as e:\n    print(f"Could not read the temperature: {e}")',
          inputs: "98.6F",
          ask: "What information does <code>e</code> give you here?",
          answer: "It gives the reason and the exact text: <code>could not convert string to float: '98.6F'</code>. The letter F at the end is the problem."
        },
        {
          title: "else and finally",
          points: [
            "The <code>else</code> block runs only when the <code>try</code> block had no exception. Put the success code there.",
            "The <code>finally</code> block runs every time, with or without an exception. Use it for cleanup or a closing message."
          ],
          code: 'pages = input("Pages read today? ")\ntry:\n    pages = int(pages)\nexcept ValueError:\n    print("That was not a number.")\nelse:\n    print(f"Great work. You read {pages} pages.")\nfinally:\n    print("Reading log closed.")',
          inputs: "12",
          ask: "Change the input to <code>ten</code>. Which blocks run now?",
          answer: "The <code>except</code> block and the <code>finally</code> block run. Python skips the <code>else</code> block, because an exception happened."
        },
        {
          title: "Common runtime exceptions",
          table: {
            head: ["Exception", "A common cause"],
            rows: [
              ["<code>ValueError</code>", "The type is right, but the value is wrong: <code>int(\"hello\")</code>"],
              ["<code>TypeError</code>", "The operation does not work with this type: <code>\"5\" + 5</code>"],
              ["<code>KeyError</code>", "A dictionary does not have this key: <code>prices[\"juice\"]</code>"],
              ["<code>IndexError</code>", "A list does not have this position: <code>colors[10]</code>"],
              ["<code>FileNotFoundError</code>", "The file path does not exist"],
              ["<code>ZeroDivisionError</code>", "Division by zero: <code>10 / 0</code>"],
              ["<code>AttributeError</code>", "The value does not have this method: <code>(42).upper()</code>"]
            ]
          },
          code: 'prices = {"tea": 2.5, "coffee": 3.0}\norder = input("Drink? ")\ntry:\n    print(f"{order} costs ${prices[order]:.2f}")\nexcept KeyError:\n    print(f"Sorry, we do not sell {order}.")',
          inputs: "juice",
          ask: "Change the input to <code>Tea</code>, with a capital T. What happens, and why?",
          answer: "Python prints the \"Sorry\" message. Dictionary keys are case-sensitive, so <code>\"Tea\"</code> and <code>\"tea\"</code> are different keys."
        }
      ]
    },
    {
      id: "raise",
      title: "raise and logging",
      slides: [
        {
          title: "Raising your own exception",
          points: [
            "<code>raise</code> stops the function immediately and sends an exception to the code that called it.",
            "Use <code>raise</code> when a function receives a value that it cannot use.",
            "Include a clear message: <code>raise ValueError(\"...\")</code>."
          ],
          code: 'def set_alarm(hour):\n    if hour < 0 or hour > 23:\n        raise ValueError(f"hour must be between 0 and 23, got {hour}")\n    return f"Alarm set for {hour}:00"\n\ntry:\n    print(set_alarm(7))\n    print(set_alarm(25))\n    print(set_alarm(9))\nexcept ValueError as e:\n    print(f"Could not set the alarm: {e}")',
          ask: "Line 9 uses a valid hour. Why does it not print anything?",
          answer: "Line 8 raised an exception, so Python jumped to the <code>except</code> block. The rest of the <code>try</code> block, including line 9, never ran."
        },
        {
          title: "When nobody catches the exception",
          points: [
            "If no <code>try</code>/<code>except</code> catches the exception, the program stops and shows your message.",
            "The traceback lists each call, from the outside to the inside. The last line of code in the traceback is where the exception was raised.",
            "During development, a crash with a clear message is helpful, because it shows you the problem immediately."
          ],
          code: 'def split_bill(total, people):\n    if people < 1:\n        raise ValueError(f"people must be at least 1, got {people}")\n    return total / people\n\nprint(split_bill(60, 3))\nprint(split_bill(60, 0))',
          ask: "The traceback shows two lines of your code: line 7 and line 3. Which line contains the real mistake?",
          answer: "Line 7 does. It calls the function with 0 people. Line 3 is the check that found the problem and raised the error."
        },
        {
          title: "The logging module",
          points: [
            "<code>logging</code> records messages for developers. Each message has a <strong>level</strong> that shows how serious it is.",
            "<code>logging.basicConfig(level=...)</code> sets the lowest level that appears. Messages below that level are hidden."
          ],
          table: {
            head: ["Level", "When to use it"],
            rows: [
              ["<code>DEBUG</code>", "Details for development, such as variable values"],
              ["<code>INFO</code>", "Confirmation that things work as expected"],
              ["<code>WARNING</code>", "Something unexpected happened, but the program can continue"],
              ["<code>ERROR</code>", "A serious problem stopped part of the program"]
            ]
          },
          code: 'import logging\n\nlogging.basicConfig(level=logging.DEBUG)\n\ndef average(scores):\n    logging.debug(f"average() received {scores}")\n    if not scores:\n        logging.warning("No scores, so the average is 0.")\n        return 0\n    result = sum(scores) / len(scores)\n    logging.info(f"Average is {result}")\n    return result\n\nprint(average([80, 90, 100]))\nprint(average([]))',
          ask: "Change <code>DEBUG</code> on line 3 to <code>WARNING</code>, and run the code again. Which messages disappear?",
          answer: "The DEBUG and INFO messages disappear. The WARNING message stays, because it is at the new level. You did not delete any lines of code."
        },
        {
          title: "print() or logging?",
          points: [
            "Use <code>print()</code> for messages that the <strong>user</strong> needs to see.",
            "Use <code>logging</code> for messages that <strong>developers</strong> need to see, such as values and warnings.",
            "Each log line shows the level, the logger name (<code>root</code>), and your message."
          ],
          code: 'import logging\n\nlogging.basicConfig(level=logging.WARNING)\n\nage = int(input("Your age? "))\nlogging.debug(f"age is {age}")\nif age > 120:\n    logging.warning(f"Unusual age entered: {age}")\nprint(f"Thank you. You entered {age}.")',
          inputs: "130",
          ask: "Which output line is for the user, and which line is for developers? Why does the DEBUG message not appear?",
          answer: "\"Thank you. You entered 130.\" is for the user. The WARNING line is for developers. The DEBUG message does not appear, because the level is set to WARNING."
        }
      ]
    },
    {
      id: "defensive",
      title: "Defensive programming",
      slides: [
        {
          title: "Check inputs first",
          points: [
            "<strong>Defensive programming</strong> means you expect problems and check for them before they cause an error.",
            "Check the type with <code>isinstance(value, int)</code>. Check that a number is in range, and that a string or list is not empty.",
            "When a check fails, raise a clear error immediately."
          ],
          code: 'def ticket_total(quantity, price):\n    if not isinstance(quantity, int):\n        raise TypeError(f"quantity must be a whole number, got {type(quantity).__name__}")\n    if quantity < 1:\n        raise ValueError(f"quantity must be at least 1, got {quantity}")\n    return quantity * price\n\nprint(ticket_total(3, 12.5))\nprint(ticket_total("3", 12.5))',
          ask: "Delete lines 2 and 3, and run the code again. Which message is easier to understand: the old one or the new one?",
          answer: "The old message is easier. Without the check, Python raises <code>TypeError: can't multiply sequence by non-int of type 'float'</code>, which does not mention <code>quantity</code> at all."
        },
        {
          title: "Guard clauses",
          points: [
            "A <strong>guard clause</strong> is an <code>if</code> at the top of a function that returns early when something is wrong.",
            "Each guard handles one problem.",
            "The main work stays at the bottom of the function, without deep nesting."
          ],
          code: 'def ship_package(weight, address):\n    if weight <= 0:\n        return "Error: the weight must be greater than 0."\n    if weight > 30:\n        return "Error: packages over 30 kg need freight shipping."\n    if not address:\n        return "Error: the address is empty."\n\n    cost = 5 + weight * 1.2\n    return f"Shipping to {address}: ${cost:.2f}"\n\nprint(ship_package(4, "12 Oak Street"))\nprint(ship_package(45, "12 Oak Street"))\nprint(ship_package(4, ""))',
          ask: "Add a call with a weight of 0 and an empty address. How many error messages do you get, and why?",
          answer: "You get only the weight error. The first guard that finds a problem returns, so the function stops there."
        },
        {
          title: "Checking for None",
          points: [
            "Many functions return <code>None</code> when they cannot find something.",
            "If you use <code>None</code> like a dictionary, Python raises <code>TypeError: 'NoneType' object is not subscriptable</code>.",
            "Check with <code>if result is None:</code> before you use the value."
          ],
          code: 'def find_book(books, title):\n    for book in books:\n        if book["title"] == title:\n            return book\n    return None\n\nlibrary = [{"title": "Kindred", "pages": 264}, {"title": "Beloved", "pages": 324}]\nbook = find_book(library, "Sula")\nif book is None:\n    print("That book is not in the library.")\nelse:\n    print(f"{book[\'title\']} has {book[\'pages\']} pages.")',
          ask: "Replace lines 9 to 12 with <code>print(book[\"pages\"])</code>. Which error do you get?",
          answer: "<code>TypeError: 'NoneType' object is not subscriptable</code>. The function returned <code>None</code>, and you cannot use <code>[\"pages\"]</code> on <code>None</code>."
        },
        {
          title: "Fail loudly, not silently",
          points: [
            "<code>except: pass</code> catches the error and does nothing. The program continues with missing or wrong data.",
            "The bug then appears later, far from the real cause, or it never appears at all.",
            "When you catch an exception, do something: print a message, log it, return a safe default, or raise it again."
          ],
          code: 'readings = ["21.5", "22.0", "N/A", "23.5"]\ntotal = 0\nfor reading in readings:\n    try:\n        total += float(reading)\n    except ValueError:\n        pass\nprint(f"Average: {total / len(readings):.2f}")',
          ask: "The average of the three valid readings is 22.33. Why does the program print 16.75? How would you fix it?",
          answer: "The <code>except</code> block hides the bad reading, but <code>len(readings)</code> still counts it. Count the valid readings in a separate variable, and print a warning in the <code>except</code> block instead of <code>pass</code>."
        },
        {
          title: "assert for your own assumptions",
          points: [
            "<code>assert condition, \"message\"</code> raises an <code>AssertionError</code> when the condition is False.",
            "Use <code>assert</code> to check your own code while you build it.",
            "Do not use <code>assert</code> to check user input. Python skips every <code>assert</code> when it runs with the <code>-O</code> option. For user input, use <code>if</code> and <code>raise</code>."
          ],
          code: 'def redeem_points(balance, cost):\n    new_balance = balance - cost\n    assert new_balance >= 0, f"balance went negative: {new_balance}"\n    return new_balance\n\nprint(redeem_points(500, 120))\nprint(redeem_points(100, 120))',
          ask: "Suppose <code>cost</code> comes from what a user types. Should this check be an <code>assert</code>? What should you use instead?",
          answer: "No. A check on user input must always run, so use <code>if cost &gt; balance:</code> and <code>raise ValueError(...)</code>. Keep <code>assert</code> for mistakes in your own code."
        }
      ]
    },
    {
      id: "graceful",
      title: "Failing gracefully",
      slides: [
        {
          title: "Return a safe default",
          points: [
            "<strong>Graceful degradation</strong> means the program explains the problem and continues with a safe value instead of crashing.",
            "A function that returns a list should return <code>[]</code> when it fails. Avoid returning <code>None</code>.",
            "Then the caller can use the result immediately, or check <code>if tasks:</code> first."
          ],
          code: 'def load_tasks(filename):\n    try:\n        with open(filename) as f:\n            return [line.strip() for line in f if line.strip()]\n    except FileNotFoundError:\n        print(f"Could not find {filename}. Starting with no tasks.")\n        return []\n\ntasks = load_tasks("todo.txt")\nprint(f"You have {len(tasks)} tasks.")\nfor task in tasks:\n    print("-", task)',
          files: { "tasks.txt": "Buy stamps\nCall the bank\n\nWater the plants\n" },
          ask: "Change line 9 to read <code>tasks.txt</code>, the file that exists. What changes? Then think: what would line 10 do if the function returned <code>None</code>?",
          answer: "The program prints three tasks, and the <code>if line.strip()</code> part skips the empty line. If the function returned <code>None</code>, line 10 would raise a <code>TypeError</code>, because <code>None</code> has no length."
        },
        {
          title: "Catch errors row by row",
          points: [
            "When you process many rows, put the <code>try</code>/<code>except</code> <strong>inside</strong> the loop.",
            "Then Python skips only the bad row and continues with the next row.",
            "Keep a list of the skipped rows and the reason for each one."
          ],
          code: 'import csv\n\nclean = []\nskipped = []\nwith open("volunteer_hours.csv", newline="") as f:\n    reader = csv.DictReader(f)\n    for row_number, row in enumerate(reader, start=1):\n        try:\n            hours = float(row["hours"])\n        except ValueError as e:\n            skipped.append(f"Row {row_number}: {e}")\n        else:\n            clean.append({"name": row["name"], "hours": hours})\n\nprint(f"Parsed {len(clean)} rows, skipped {len(skipped)}.")\nfor reason in skipped:\n    print(" ", reason)',
          files: { "volunteer_hours.csv": "name,event,hours\nAna,Food drive,3\nBen,Park cleanup,two\nChen,Food drive,4.5\nDara,Book sale,\nEli,Park cleanup,2\n" },
          ask: "Suppose the <code>try</code> and <code>except</code> were around the whole <code>for</code> loop instead. How many rows would be parsed?",
          answer: "Only 1 row would be parsed. The error on row 2 would end the whole loop, so the rows for Chen and Eli would be lost too."
        },
        {
          title: "Extra columns hide under a None key",
          points: [
            "When a row has <strong>more</strong> values than the header, <code>csv.DictReader</code> does not raise an error. It stores the extra values in a list under the key <code>None</code>.",
            "When a row has <strong>fewer</strong> values than the header, the missing fields get the value <code>None</code>.",
            "To find extra columns, check <code>if None in row:</code> before the <code>try</code> block."
          ],
          code: 'import csv\n\nwith open("sign_ups.csv", newline="") as f:\n    for row in csv.DictReader(f):\n        print(row)',
          files: { "sign_ups.csv": "name,shift,hours\nFatima,morning,3\nGus,evening,2,bring snacks\nHana,morning\n" },
          ask: "Would <code>float(row[\"hours\"])</code> raise an error for Gus? What about Hana?",
          answer: "Gus: no error. His hours are <code>'2'</code>, so his row looks valid unless you check <code>if None in row</code>. Hana: <code>float(None)</code> raises a <code>TypeError</code>, not a <code>ValueError</code>."
        }
      ]
    },
    {
      id: "venv",
      title: "pip and virtual environments",
      slides: [
        {
          title: "pip and PyPI",
          points: [
            "A <strong>package</strong> is code that other developers wrote and shared.",
            "<strong>PyPI</strong> (pypi.org) is the public collection of Python packages.",
            "<strong>pip</strong> is the tool that downloads a package from PyPI and installs it.",
            "A package can depend on other packages. pip installs those packages too."
          ],
          code: "pip --version",
          lang: "bash",
          output: "pip 23.2.1 from /Users/you/python_class/.venv/lib/python3.12/site-packages/pip (python 3.12)",
          ask: "The output shows a path. Where will pip install packages?",
          answer: "pip will install them inside the <code>.venv</code> folder, because that virtual environment is active."
        },
        {
          title: "Virtual environments",
          points: [
            "Without a virtual environment, all of your projects share one set of packages. Two projects might need two different versions of the same package.",
            "A <strong>virtual environment</strong> is a separate folder of packages for one project. The usual name is <code>.venv</code>.",
            "After you activate it, the prompt starts with <code>(.venv)</code>. Activate it again in every new terminal window."
          ],
          table: {
            head: ["Task", "Command"],
            rows: [
              ["Create the environment (once)", "<code>python3 -m venv .venv</code>"],
              ["Activate on macOS or Linux", "<code>source .venv/bin/activate</code>"],
              ["Activate on Windows (Git Bash)", "<code>source .venv/Scripts/activate</code>"],
              ["Leave the environment", "<code>deactivate</code>"]
            ]
          },
          code: "python3 -m venv .venv\nsource .venv/bin/activate\nwhich python",
          lang: "bash",
          output: "/Users/you/python_class/.venv/bin/python",
          ask: "You open a new terminal tomorrow and run your script. Python says <code>ModuleNotFoundError: No module named 'requests'</code>. What is the most likely cause?",
          answer: "The virtual environment is not active in the new terminal. Activate it, check for <code>(.venv)</code> in the prompt, and run the script again."
        },
        {
          title: "Install a package and save requirements.txt",
          points: [
            "<code>pip freeze</code> lists every installed package with its exact version.",
            "The <code>&gt;</code> sign sends that list into a file named <code>requirements.txt</code>.",
            "On another computer, <code>pip install -r requirements.txt</code> installs the same versions.",
            "Your version numbers will be different from these numbers. That is normal."
          ],
          code: "pip install requests\npip freeze > requirements.txt\ncat requirements.txt",
          lang: "bash",
          output: "...\nSuccessfully installed certifi-2026.11.20 charset_normalizer-3.5.3 idna-3.22 requests-2.34.2 urllib3-2.8.1\ncertifi==2026.11.20\ncharset-normalizer==3.5.3\nidna==3.22\nrequests==2.34.2\nurllib3==2.8.1",
          ask: "You installed only <code>requests</code>. Why does <code>requirements.txt</code> list five packages?",
          answer: "<code>requests</code> depends on four other packages, and pip installed them too. <code>pip freeze</code> lists everything in the environment."
        },
        {
          title: "Warmup 4: print the version",
          points: [
            "The browser editor does not have <code>requests</code>, so this code is shown here without a Run button. Run it in your terminal with the virtual environment active.",
            "Read the version from <code>requests.__version__</code>. Do not type the version number yourself.",
            "Do not commit the <code>.venv</code> folder. List <code>.venv/</code> in your <code>.gitignore</code> file."
          ],
          code: 'import requests\n\nprint("requests version:", requests.__version__)',
          run: false,
          output: "requests version: 2.34.2",
          ask: "Your script prints 2.34.2, but your <code>requirements.txt</code> says <code>requests==2.31.0</code>. What does that tell you?",
          answer: "The script ran in a different environment from the one you saved. Activate the project's environment, and then run <code>pip freeze &gt; requirements.txt</code> again."
        }
      ]
    }
  ],

  // ------------------------------------------------------------------
  // PREDICT-THEN-CHECK
  // ------------------------------------------------------------------
  predict: [
    {
      title: "Where the try block stops",
      concept: "try/except",
      code: 'try:\n    print("Step 1")\n    number = int("3.5")\n    print("Step 2")\nexcept ValueError:\n    print("Step 3")\nprint("Step 4")',
      output: "Step 1\nStep 3\nStep 4",
      explain: [
        "<code>int(\"3.5\")</code> raises a <code>ValueError</code>. <code>int()</code> cannot read text that contains a decimal point.",
        "When the error happens, Python skips the rest of the <code>try</code> block, so \"Step 2\" never prints.",
        "After the <code>except</code> block, the program continues normally and prints \"Step 4\"."
      ]
    },
    {
      title: "Good, bad, checked",
      concept: "else and finally",
      code: 'def check(text):\n    try:\n        value = float(text)\n    except ValueError:\n        print("bad")\n    else:\n        print("good", value)\n    finally:\n        print("checked", text)\n\ncheck("7")\ncheck("seven")',
      output: "good 7.0\nchecked 7\nbad\nchecked seven",
      explain: [
        "For <code>\"7\"</code>, there is no exception, so <code>else</code> runs. The value is a float, so it prints <code>7.0</code>.",
        "For <code>\"seven\"</code>, <code>except</code> runs and <code>else</code> is skipped.",
        "<code>finally</code> runs both times."
      ]
    },
    {
      title: "Which messages appear?",
      concept: "Logging levels",
      code: 'import logging\n\nlogging.basicConfig(level=logging.INFO)\nlogging.debug("Loading settings")\nlogging.info("Settings loaded")\nprint("Hello!")\nlogging.warning("Disk almost full")\nlogging.error("Could not save")',
      output: "INFO:root:Settings loaded\nHello!\nWARNING:root:Disk almost full\nERROR:root:Could not save",
      explain: [
        "The level is INFO, so INFO, WARNING, and ERROR messages appear. DEBUG is below INFO, so it is hidden.",
        "Log lines start with the level and the logger name: <code>INFO:root:</code>.",
        "<code>print()</code> output has no prefix."
      ]
    },
    {
      title: "The missing return",
      concept: "Safe defaults and None",
      code: 'def parse_price(text):\n    try:\n        return float(text)\n    except ValueError:\n        print(f"Bad price: {text}")\n\nprices = [parse_price("4.50"), parse_price("free"), parse_price("2")]\nprint(prices)',
      output: "Bad price: free\n[4.5, None, 2.0]",
      explain: [
        "The <code>except</code> block prints a message, but it has no <code>return</code>. A function without a <code>return</code> returns <code>None</code>.",
        "The list now contains <code>None</code>. A later line such as <code>sum(prices)</code> would raise a <code>TypeError</code>.",
        "Decide what the function should return on failure, such as <code>0.0</code>, and return it on purpose."
      ]
    },
    {
      title: "Which except runs?",
      concept: "Specific exceptions",
      code: 'stock = {"apples": 12, "pears": 0}\ntry:\n    per_box = 6 / stock["pears"]\n    print(stock["plums"])\nexcept KeyError as e:\n    print("Missing item:", e)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")',
      output: "Cannot divide by zero",
      explain: [
        "Line 3 fails first: <code>stock[\"pears\"]</code> is <code>0</code>, so <code>6 / 0</code> raises a <code>ZeroDivisionError</code>.",
        "Python stops at the first exception, so line 4 never runs and the <code>KeyError</code> never happens.",
        "Python checks the <code>except</code> blocks from top to bottom and runs the first one that matches."
      ]
    },
    {
      title: "Registration",
      concept: "raise travels to the caller",
      code: 'def check_age(age):\n    if age < 0:\n        raise ValueError("age cannot be negative")\n    print("age ok")\n\ndef register(name, age):\n    print("Registering", name)\n    check_age(age)\n    print("Registered", name)\n\ntry:\n    register("Lin", 30)\n    register("Max", -2)\nexcept ValueError as e:\n    print("Error:", e)',
      output: "Registering Lin\nage ok\nRegistered Lin\nRegistering Max\nError: age cannot be negative",
      explain: [
        "Lin's registration finishes normally.",
        "For Max, <code>check_age()</code> raises an exception. It stops <code>check_age()</code> and also <code>register()</code>, so \"Registered Max\" never prints.",
        "The exception moves from function to caller until a <code>try</code>/<code>except</code> catches it."
      ]
    },
    {
      title: "Counting rows",
      concept: "csv.DictReader and extra columns",
      code: 'import csv\n\nparsed = 0\nskipped = 0\nwith open("supplies.csv", newline="") as f:\n    for row in csv.DictReader(f):\n        try:\n            float(row["amount"])\n            parsed += 1\n        except ValueError:\n            skipped += 1\nprint("parsed:", parsed, "skipped:", skipped)',
      files: { "supplies.csv": "item,amount\npens,3\nglue,\ntape,2,extra\n" },
      output: "parsed: 2 skipped: 1",
      explain: [
        "The glue row has an empty amount. <code>float(\"\")</code> raises a <code>ValueError</code>, so it is skipped.",
        "The tape row has an extra column, but its amount is <code>\"2\"</code>. <code>csv.DictReader</code> stores the extra value under the key <code>None</code> and raises no error.",
        "That is why the tape row counts as parsed. To skip it, check <code>if None in row:</code> before the <code>try</code> block."
      ]
    }
  ],

  // ------------------------------------------------------------------
  // ERROR DETECTIVE
  // ------------------------------------------------------------------
  errorDetective: [
    {
      title: "Ticket counter",
      code: 'while True:\n    answer = input("How many tickets? ")\n    tickets = int(answer)\n    try:\n        print(f"You ordered {tickets} tickets.")\n        break\n    except ValueError:\n        print("Please type a whole number.")',
      input: "two",
      traceback: "How many tickets? two\nTraceback (most recent call last):\n  File \"main.py\", line 3, in <module>\n    tickets = int(answer)\n              ^^^^^^^^^^^\nValueError: invalid literal for int() with base 10: 'two'",
      where: 3,
      what: "ValueError",
      why: "The code has a <code>try</code>/<code>except ValueError</code>, but the line that raises the error, <code>int(answer)</code>, is <strong>outside</strong> the <code>try</code> block. The <code>except</code> block only protects the lines inside <code>try</code>.",
      fix: 'while True:\n    answer = input("How many tickets? ")\n    try:\n        tickets = int(answer)\n    except ValueError:\n        print("Please type a whole number.")\n    else:\n        print(f"You ordered {tickets} tickets.")\n        break',
      fixInput: "two\n2",
      takeaway: "Put the line that can fail inside the <code>try</code> block. Here, that line is the conversion, not the <code>print()</code>."
    },
    {
      title: "The column is right there",
      code: 'import csv\n\nwith open("menu.csv", newline="") as f:\n    for row in csv.DictReader(f):\n        print(row["dish"], "costs", float(row["price"]))',
      files: { "menu.csv": "dish, price\nSoup, 6.50\nSalad, 8.00\n" },
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 5, in <module>\n    print(row[\"dish\"], \"costs\", float(row[\"price\"]))\n                                      ~~~^^^^^^^^^\nKeyError: 'price'",
      where: 5,
      what: "KeyError",
      why: "This message is confusing, because the file clearly has a price column. The header is <code>dish, price</code>, with a space after the comma. The real key is <code>\" price\"</code>, with a space at the start. Python shows the key you asked for, which does not exist.",
      fix: 'import csv\n\nwith open("menu.csv", newline="") as f:\n    for row in csv.DictReader(f):\n        # The header has a space before "price".\n        print(row["dish"], "costs", float(row[" price"]))',
      takeaway: "When a <code>KeyError</code> names a key that you can see in the file, add <code>print(row)</code> to see the real keys. Spaces and capital letters are part of a key."
    },
    {
      title: "Booking a room",
      code: 'def book_room(nights):\n    if nights < 1:\n        raise ValueError(f"nights must be at least 1, got {nights}")\n    return nights * 89\n\ncheck_in = 14\ncheck_out = 12\nprint(f"Total: ${book_room(check_out - check_in)}")',
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 8, in <module>\n    print(f\"Total: ${book_room(check_out - check_in)}\")\n                     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"main.py\", line 3, in book_room\n    raise ValueError(f\"nights must be at least 1, got {nights}\")\nValueError: nights must be at least 1, got -2",
      where: 3,
      what: "ValueError",
      why: "The error is raised on line 3, but line 3 is the guard, and the guard is correct. The traceback also lists line 8, which called the function with <code>12 - 14</code>, or -2 nights. The dates on lines 6 and 7 are swapped.",
      fix: 'def book_room(nights):\n    if nights < 1:\n        raise ValueError(f"nights must be at least 1, got {nights}")\n    return nights * 89\n\ncheck_in = 12\ncheck_out = 14\nprint(f"Total: ${book_room(check_out - check_in)}")',
      takeaway: "When your own <code>raise</code> stops the program, the guard did its job. Read one step up in the traceback to find the call that sent the bad value."
    },
    {
      title: "Members missing",
      code: 'def load_names(filename):\n    try:\n        with open(filename) as f:\n            return f.read().split("\\n")\n    except Exception:\n        pass\n\nnames = load_names("member.txt")\nprint(f"Loaded {len(names)} members.")',
      files: { "members.txt": "Ada\nBo\nCy" },
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 9, in <module>\n    print(f\"Loaded {len(names)} members.\")\n                    ^^^^^^^^^^\nTypeError: object of type 'NoneType' has no len()",
      where: 9,
      what: "TypeError",
      why: "This message is misleading. It points to line 9, but the real cause is on line 8: the file name is <code>member.txt</code> instead of <code>members.txt</code>. <code>except Exception: pass</code> hid the <code>FileNotFoundError</code>, so the function returned <code>None</code>.",
      fix: 'def load_names(filename):\n    try:\n        with open(filename) as f:\n            return f.read().split("\\n")\n    except FileNotFoundError:\n        print(f"Could not find {filename}.")\n        return []\n\nnames = load_names("members.txt")\nprint(f"Loaded {len(names)} members.")',
      takeaway: "<code>except: pass</code> moves the error to a different place, where it is harder to understand. Catch a specific exception, print a message, and return a safe default."
    },
    {
      title: "The short row",
      code: 'import csv\n\nwith open("expenses.csv", newline="") as f:\n    for row_number, row in enumerate(csv.DictReader(f), start=1):\n        try:\n            amount = float(row["amount"])\n            print(f"Row {row_number}: ${amount:.2f}")\n        except (ValueError, KeyError) as e:\n            print(f"Row {row_number} skipped: {e}")',
      files: { "expenses.csv": "name,category,amount\nKim,Food,12.50\nLuis,Transport\nMoe,Food,abc\n" },
      traceback: "Row 1: $12.50\nTraceback (most recent call last):\n  File \"main.py\", line 6, in <module>\n    amount = float(row[\"amount\"])\n             ^^^^^^^^^^^^^^^^^^^^\nTypeError: float() argument must be a string or a real number, not 'NoneType'",
      where: 6,
      what: "TypeError",
      why: "Luis's row has no amount at all. <code>csv.DictReader</code> does not raise a <code>KeyError</code> for a missing field. It fills the field with <code>None</code>. <code>float(None)</code> raises a <code>TypeError</code>, and the <code>except</code> line does not list <code>TypeError</code>.",
      fix: 'import csv\n\nwith open("expenses.csv", newline="") as f:\n    for row_number, row in enumerate(csv.DictReader(f), start=1):\n        if row["amount"] is None:\n            print(f"Row {row_number} skipped: missing amount")\n            continue\n        try:\n            amount = float(row["amount"])\n            print(f"Row {row_number}: ${amount:.2f}")\n        except (ValueError, KeyError) as e:\n            print(f"Row {row_number} skipped: {e}")',
      takeaway: "Test your code with the bad data you expect. A missing value in a CSV file becomes <code>None</code>, so check for <code>None</code> before you convert it."
    },
    {
      title: "Half the report",
      silent: true,
      code: 'import csv\n\ntotal = 0\ndays = 0\ntry:\n    with open("steps.csv", newline="") as f:\n        for row in csv.DictReader(f):\n            total += int(row["steps"])\n            days += 1\nexcept ValueError:\n    print("Skipped a row with bad data.")\nprint(f"{days} days, {total} steps")',
      files: { "steps.csv": "day,steps\nMon,8200\nTue,n/a\nWed,9100\nThu,7600\n" },
      traceback: "Skipped a row with bad data.\n1 days, 8200 steps",
      expected: "Only Tuesday has bad data. The report should show 3 days and 24900 steps.",
      where: 5,
      what: "No error, but the answer is wrong",
      why: "The <code>try</code> block is around the <strong>whole loop</strong>. When Tuesday fails, Python leaves the loop and goes to the <code>except</code> block. Wednesday and Thursday are never read. The message says \"Skipped a row\", but the program actually skipped three rows.",
      fix: 'import csv\n\ntotal = 0\ndays = 0\nwith open("steps.csv", newline="") as f:\n    for row in csv.DictReader(f):\n        try:\n            total += int(row["steps"])\n        except ValueError:\n            print(f"Skipped {row[\'day\']}: bad steps value")\n        else:\n            days += 1\nprint(f"{days} days, {total} steps")',
      takeaway: "Put the <code>try</code>/<code>except</code> inside the loop, so each row gets its own chance. This is the main skill in this week's mini-project."
    }
  ],

  // ------------------------------------------------------------------
  // AI CODE REVIEW
  // ------------------------------------------------------------------
  aiReview: [
    {
      title: "The defensive CSV reader",
      section: "Mini-project",
      request: "Write a Python script that reads ../data/messy_data.csv with csv.DictReader and skips bad rows.",
      requirements: [
        "Wraps opening the file in <code>try</code>/<code>except FileNotFoundError</code>",
        "Processes <strong>each row</strong> in its own <code>try</code>/<code>except</code>, catching <code>ValueError</code> and <code>KeyError</code>",
        "Skips rows with extra columns (check <code>if None in row</code>)",
        "Collects the good rows in a list of dictionaries",
        "Prints rows attempted, parsed, and skipped, a reason for each skipped row, and the clean data"
      ],
      code: 'import csv\n\nclean_rows = []\nskipped = 0\n\ntry:\n    with open("../data/messy_data.csv", newline="") as f:\n        reader = csv.DictReader(f)\n        for row in reader:\n            amount = float(row["amount"])\n            clean_rows.append({"name": row["name"], "category": row["category"], "amount": amount})\nexcept:\n    print("There was a problem with a row.")\n    skipped += 1\n\nprint("=== CSV Report ===")\nprint(f"Rows parsed:  {len(clean_rows)}")\nprint(f"Rows skipped: {skipped}")\nprint()\nprint("Clean data:")\nfor row in clean_rows:\n    print(f"  {row[\'name\']} | {row[\'category\']} | ${row[\'amount\']:.2f}")',
      files: { "../data/messy_data.csv": "name,category,amount\nRosa,Groceries,23.40\nTomas,Transport,12.00,late fee\nMei,Utilities,61.25\nOmar,Groceries,abc\nLucia,Transport,9.10\nAde,Rent,800.00\nPriya,Groceries,\n" },
      sampleOutput: "There was a problem with a row.\n=== CSV Report ===\nRows parsed:  3\nRows skipped: 1\n\nClean data:\n  Rosa | Groceries | $23.40\n  Tomas | Transport | $12.00\n  Mei | Utilities | $61.25",
      issues: [
        {
          lines: [6, 12, 13, 14],
          title: "One try/except around the whole loop",
          detail: "When Omar's row fails, Python leaves the loop, so it never reads the last 3 rows. Lucia and Ade have valid amounts, but they are missing from the clean data. The report says that only 1 row was skipped."
        },
        {
          lines: [12],
          title: "A bare except: instead of specific exceptions",
          detail: "<code>except:</code> catches everything. If the file is missing, the program prints \"There was a problem with a row\", which is the wrong message. The assignment asks for <code>FileNotFoundError</code> around the file and <code>ValueError</code> and <code>KeyError</code> for each row."
        },
        {
          lines: [9, 10, 11, 16, 17, 18],
          title: "No extra-column check, no attempted count, and no reasons",
          detail: "Tomas's row has an extra column, and it appears in the clean data. The report also has no \"Rows attempted\" line and no reason for each skipped row."
        }
      ],
      strengths: [
        "It uses <code>csv.DictReader</code> and <code>newline=\"\"</code>, as the assignment asks.",
        "It collects clean rows as a list of dictionaries.",
        "It formats money with <code>:.2f</code>."
      ],
      followUp: "The report looks finished. How could a reader of this report learn that rows are missing? Which test data would show the problem immediately?"
    },
    {
      title: "Ask again",
      section: "Warmup 1",
      request: "Write Python that asks for a number and asks again if the input is not a number.",
      requirements: [
        "Catches <code>ValueError</code> with <code>try</code>/<code>except</code>",
        "Uses a loop, so it keeps asking until the input is valid",
        "Prints the number once it is valid"
      ],
      code: 'text = input("Enter a number: ")\ntry:\n    number = float(text)\nexcept ValueError:\n    print("That is not a valid number. Try again.")\n    text = input("Enter a number: ")\n    number = float(text)\nprint(f"You entered: {number}")',
      testInput: "hello\nabc",
      sampleInput: "hello\n42",
      sampleOutput: "Enter a number: hello\nThat is not a valid number. Try again.\nEnter a number: 42\nYou entered: 42.0",
      issues: [
        {
          lines: [1, 2, 3, 4, 5, 6, 7],
          title: "There is no loop, so it asks again only once",
          detail: "Run it with <code>hello</code> and then <code>abc</code>. The second bad answer crashes the program with a <code>ValueError</code>. The assignment asks for a loop that repeats until the input is valid."
        },
        {
          lines: [6, 7],
          title: "The second conversion is outside any try block",
          detail: "Line 7 is inside the <code>except</code> block, so no <code>try</code> protects it. Putting <code>input()</code> inside the <code>except</code> block is a common mistake."
        }
      ],
      strengths: [
        "It catches <code>ValueError</code> by name, not with a bare <code>except:</code>.",
        "It uses <code>float()</code>, so it accepts numbers such as 3.5.",
        "The messages are clear."
      ],
      followUp: "The AI tested one bad answer and one good answer. Which answers would you type to test this code, and why?"
    },
    {
      title: "Safe division",
      section: "Warmup 2",
      request: "Write Python that divides two numbers and does not crash on division by zero.",
      requirements: [
        "Asks for two numbers",
        "Catches <code>ZeroDivisionError</code> by name (not a bare <code>except</code>)",
        "Prints a friendly message for a zero denominator",
        "Prints the result for valid numbers"
      ],
      code: 'try:\n    numerator = float(input("Enter the numerator: "))\n    denominator = float(input("Enter the denominator: "))\n    result = numerator / denominator\n    print(f"{numerator} ÷ {denominator} = {result}")\nexcept Exception:\n    print("You cannot divide by zero. Please try a non-zero denominator.")',
      testInput: "ten",
      sampleInput: "10\n0",
      sampleOutput: "Enter the numerator: 10\nEnter the denominator: 0\nYou cannot divide by zero. Please try a non-zero denominator.",
      issues: [
        {
          lines: [6],
          title: "except Exception instead of ZeroDivisionError",
          detail: "The assignment asks for <code>except ZeroDivisionError</code>. <code>except Exception</code> catches almost every error, including errors that you did not expect."
        },
        {
          lines: [2, 6, 7],
          title: "The message is wrong for other errors",
          detail: "Type <code>ten</code> as the numerator. The problem is a <code>ValueError</code>, but the program says \"You cannot divide by zero.\" A broad <code>except</code> gives the user the wrong explanation."
        }
      ],
      strengths: [
        "The output format matches the example: <code>10.0 ÷ 4.0 = 2.5</code>.",
        "It converts both inputs with <code>float()</code>.",
        "The zero-division message is friendly."
      ],
      followUp: "The AI's code passes the zero test. How would you change it so that a typo such as \"ten\" gets its own message?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "Is your virtual environment active? Check for <code>(.venv)</code> at the start of the prompt, and activate it again in every new terminal.", tag: "venv" },
      { q: "On Windows (Git Bash), did you use <code>source .venv/Scripts/activate</code>? The <code>bin</code> folder is only on macOS and Linux.", tag: "Windows" },
      { q: "Do you see <code>ModuleNotFoundError: No module named 'requests'</code>? Check that VS Code and your terminal both use the <code>.venv</code> Python.", tag: "Warmup 4" },
      { q: "Is the line that can fail, such as <code>int()</code> or <code>float()</code>, inside the <code>try</code> block?", tag: "try/except" },
      { q: "Did you write <code>except:</code> or <code>except Exception: pass</code>? Name the exception, and do something in the <code>except</code> block.", tag: "Broad except" },
      { q: "Is your <code>try</code>/<code>except</code> inside the <code>for</code> loop, so one bad row does not stop the other rows?", tag: "Mini-project" },
      { q: "Do you check <code>if None in row</code> before the <code>try</code> block? <code>csv.DictReader</code> does not raise an error for extra columns.", tag: "Extra column" },
      { q: "Does a function return <code>None</code> when the caller expects a list? Return <code>[]</code> instead.", tag: "Safe defaults" },
      { q: "Do your counts add up? Rows attempted should equal rows parsed plus rows skipped.", tag: "Report" },
      { q: "Are you using <code>assert</code> to check user input? Use <code>if</code> and <code>raise</code> instead.", tag: "assert" }
    ],
    submitChecklist: [
      "You merged your Assignment 7 pull request (if it was successful) and ran git pull origin main.",
      "Your work is on the assignment-8 branch, in the week-8/assignment-8 folder.",
      "warmup1.py uses a loop and try/except ValueError, and it asks again until the number is valid.",
      "warmup2.py catches ZeroDivisionError by name and prints a friendly message.",
      "warmup3.py catches FileNotFoundError and prints a helpful message with no traceback.",
      "warmup4.py imports requests, prints requests.__version__, and has your requirements.txt contents as a comment at the top.",
      "mini_project.py opens the file inside try/except FileNotFoundError and reads it with csv.DictReader.",
      "mini_project.py has a try/except inside the loop that catches ValueError and KeyError, and it checks for extra columns.",
      "The report shows rows attempted, parsed, and skipped, a reason for each skipped row, and the clean data.",
      "The .venv folder is not in your pull request.",
      "Your pull request goes from assignment-8 into main in your own fork, and you copied its link (URL1).",
      "You recorded your video reflection and copied its link (URL2)."
    ]
  }
});

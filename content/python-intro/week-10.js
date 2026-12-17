/*
  Python Intro — Week 10: Final Project Part I
  --------------------------------------------
  Everything students see during this week's sessions lives in this file.
  This is a project week: the sessions spend most of their time on the
  Project Stand-up, Bug Clinic, and reviewing code, with short Teach blocks.

  Rules for writing content (MAINTAINING.md has more detail):
  - Follow WRITING_STYLE.md. Most students are adults, and many are English
    language learners: use complete sentences, literal language, and full
    verb forms ("do not", not "don't") in explanations.
  - Only use Python that students have been taught by THIS week.
  - Run every snippet in real Python and paste the real output or traceback.
  - Write to students ("you"), because mentors share this screen.
  - Do not reuse the lesson's own examples. Students should apply ideas to new code.

  Example data: TheMealDB (https://www.themealdb.com/api/json/v1/1/search.php?s=soup),
  a free recipe API that is not one of the three project APIs. The sample
  records are copied from a real response (December 2026) and shortened to a
  few fields. Its real quirks are useful here: "meals" is null when nothing
  matches, and strArea / strTags are null for some records.

  Taught by the end of Week 10 (cumulative): Weeks 1–9 (types, input/print,
  f-strings, if/elif/else, truthy/falsy, lists, tuples, dicts with [] and
  .get(), sets, for/while loops, break/continue, list comprehensions,
  functions with parameters, return values, and docstrings, scope,
  if __name__ == "__main__", open()/with, the csv module, os, datetime,
  argparse (optional), try/except/else/finally, raise, assert, isinstance,
  guard clauses, venv/pip/requirements.txt, requests (get, params, status
  codes, raise_for_status, .json(), RequestException), API keys in
  environment variables, nested JSON) + Week 10: the fetch_data /
  process_data / display_results / main structure, {value:,} formatting,
  and pytest basics (test_ functions, assert, running pytest).
  NOT taught: the json module, classes, generator expressions and next(),
  lambda (Week 9 shows it once; avoid it), pytest fixtures and parametrize,
  matplotlib (Week 11).
  The live editor cannot run requests or pytest, so those slides use
  run: false with output recorded from a real run (requests 2.34.2,
  pytest 9.2.0, Python 3.12).
*/
CTD.registerWeek({
  course: "python-intro",
  week: 10,
  title: "Final Project Part I",
  environment: "VS Code and the terminal",

  objectives: [
    "Explore a public API in the browser and choose the fields to use before writing code",
    "Fetch data from an API, turn the response into a list of dictionaries, and wrap the request in try/except",
    "Build a CLI that accepts user input, has at least one meaningful interaction, and handles unexpected input without crashing",
    "Write pytest tests for the function that transforms API data, using sample records instead of calling the API"
  ],

  beforeNextSession: [
    "Finish Phase 1 (fetching and processing the data) and Phase 2 (the CLI) in main.py.",
    "Commit after each stage. You need at least three commits: the API call, the parsing, and the CLI.",
    "Update requirements.txt with pip freeze > requirements.txt. It must list requests.",
    "Complete README.md: the project title, the API you used, how to install and run the program, and what the CLI does.",
    "Push your week-10-final-project branch and open a pull request. In the description, say what you built and which API you chose.",
    "Record your 3 to 5 minute video and paste its link in the pull request description.",
    "Submit the pull request link with the button at the bottom of the lesson page.",
    "If you are stuck, post your error message in your class discussion channel on Slack."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, standup,
  // teach-<section id>, predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["standup", 10], ["teach-plan", 10], ["teach-core", 10],
      ["errorDetective", 10], ["bugClinic", 15], ["wrapup", 5]
    ],
    mid: [
      ["standup", 10], ["teach-cli", 10], ["predict", 10],
      ["aiReview", 15], ["bugClinic", 10], ["wrapup", 5]
    ],
    late: [
      ["standup", 10], ["teach-tests", 10], ["bugClinic", 30], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // PROJECT STAND-UP: the three questions for this phase of the project
  // ------------------------------------------------------------------
  standup: {
    prompts: [
      "Which API did you choose, and what did you finish since the last session?",
      "What will you work on next: fetching the data, processing it, the CLI, or tests?",
      "Where are you stuck, or what are you unsure about?"
    ]
  },

  // ------------------------------------------------------------------
  // TEACH: concept slides. Each section can be its own block in the plan.
  // code = starter code for the live editor (every snippet was run in Python 3.12)
  // run: false = fixed code with output recorded from a real run
  // ------------------------------------------------------------------
  slides: [
    {
      id: "plan",
      title: "Plan your project",
      slides: [
        {
          title: "Two weeks, one project",
          points: [
            "The final project takes two weeks. This week, you build the core program and a command-line interface (CLI). Next week, you add one extension to it.",
            "You use the same API for both weeks, so choose an API that interests you.",
            "Build the phases in order. Each phase uses the work from the phase before it."
          ],
          table: {
            head: ["Phase", "What you build", "You are done when..."],
            rows: [
              ["0. Plan", "Answers to five questions about your API", "You know where the records are and which fields you need."],
              ["1. Core program", "A function that fetches the data and a function that processes it", "You can print a list of small, clean dictionaries."],
              ["2. CLI", "User input, one interaction, and readable output", "A user can ask a question and get a clear answer."]
            ]
          },
          ask: "Why should your processing function work before you start the CLI?",
          answer: "The CLI uses the list that the processing function returns. If that list is wrong, every CLI result is wrong too, and the bug is harder to find."
        },
        {
          title: "Read the response before you write code",
          points: [
            "Open your API's URL in a browser tab. The browser shows the raw JSON response.",
            "Answer four questions. Is the top level a list, or a dictionary with a list inside it? Which fields does each record have? Are any fields nested? Are any values missing or <code>null</code>?",
            "This example is a real response from TheMealDB, a free recipe API, for the search word \"soup\". It is shortened. The real records have more than 50 fields each.",
            "<code>null</code> in JSON becomes <code>None</code> in Python."
          ],
          lang: "json",
          code: `{
  "meals": [
    {
      "idMeal": "52973",
      "strMeal": "Leblebi Soup",
      "strCategory": "Vegetarian",
      "strArea": "Tunisian",
      "strTags": "Soup"
    },
    {
      "idMeal": "53546",
      "strMeal": "Black Bean soup",
      "strCategory": "Starter",
      "strArea": null,
      "strTags": null
    }
  ]
}`,
          ask: "Where is the list of records? Which fields can be <code>null</code>?",
          answer: "The list is under the key <code>\"meals\"</code>, so the top level is a dictionary. In the second record, <code>strArea</code> and <code>strTags</code> are <code>null</code>. Your code must handle that."
        },
        {
          title: "Write your plan, then sketch your functions",
          points: [
            "Write down five answers before you code: the URL, the shape of the response, the 3 to 5 fields you will use, the one thing a user can do, and two things that could go wrong.",
            "Then sketch your functions. Each function has one job, takes parameters, and returns a value.",
            "Only the display function prints results. The other functions return data.",
            "Start with placeholder return values, and run the program. Then replace one placeholder at a time."
          ],
          code: `# URL:    https://www.themealdb.com/api/json/v1/1/search.php?s=soup
# Shape:  a dictionary; the records are in a list under "meals"
# Fields: strMeal, strCategory, strArea
# User:   types a category and sees the soups in it
# Risks:  no internet (try/except); "meals" can be null (use [])


def fetch_data(search_word):
    """Fetch recipes from the API. Returns the response as a dictionary."""
    return {"meals": []}


def process_data(data):
    """Keep only the fields I use. Returns a list of dictionaries."""
    return []


def display_results(results):
    """Print the results in a readable format."""
    print(f"{len(results)} result(s)")


def main():
    data = fetch_data("soup")
    results = process_data(data)
    display_results(results)


if __name__ == "__main__":
    main()`,
          ask: "The functions return placeholder values. Why is it useful to run the program before the functions are finished?",
          answer: "You can check that the functions connect in the right order. Then you replace one placeholder at a time and run the program after each change. This is build, test, build."
        }
      ]
    },
    {
      id: "core",
      title: "The core program",
      slides: [
        {
          title: "Fetch the data: request, check, return",
          points: [
            "Put the URL in a variable at the top of the file. Then you change it in only one place.",
            "<code>params</code> builds the query string for you. The search word is a parameter of the function, so you can reuse the function for other searches.",
            "<code>raise_for_status()</code> raises an error when the server returns a 4xx or 5xx status code.",
            "Return the data. Do not print it inside this function.",
            "If your API needs a key, read it with <code>os.environ.get()</code>, as you did in Assignment 9. Never put the key in your code."
          ],
          run: false,
          code: `import requests

API_URL = "https://www.themealdb.com/api/json/v1/1/search.php"


def fetch_data(search_word):
    """Fetch meals whose name contains search_word. Returns the response as a dict."""
    response = requests.get(API_URL, params={"s": search_word})
    response.raise_for_status()
    return response.json()


data = fetch_data("soup")
print(type(data))
print(data.keys())
print(len(data["meals"]))
print(data["meals"][0]["strMeal"])`,
          output: "<class 'dict'>\ndict_keys(['meals'])\n25\nLeblebi Soup",
          ask: "The output shows <code>dict_keys(['meals'])</code>. What does your processing function need to do first?",
          answer: "It needs to get the list from the <code>\"meals\"</code> key. Then it can loop over the records in that list."
        },
        {
          title: "Catch network errors",
          points: [
            "Put only the request lines inside <code>try</code>. If you wrap more code, the <code>except</code> block also catches bugs in your other functions, and you do not see their error messages.",
            "<code>requests.exceptions.RequestException</code> catches connection errors, timeouts, and bad status codes.",
            "When the request fails, return an empty value of the same type: <code>{}</code> for a dictionary, or <code>[]</code> for a list.",
            "To test your error handling, misspell the URL on purpose. This example uses <code>serch.php</code> instead of <code>search.php</code>."
          ],
          run: false,
          code: `import requests

API_URL = "https://www.themealdb.com/api/json/v1/1/serch.php"


def fetch_data(search_word):
    """Fetch meals whose name contains search_word. Returns the response as a dict."""
    try:
        response = requests.get(API_URL, params={"s": search_word})
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error: could not fetch data. {e}")
        return {}


data = fetch_data("soup")
print(data)`,
          output: "Error: could not fetch data. 404 Client Error: Not Found for url: https://www.themealdb.com/api/json/v1/1/serch.php?s=soup\n{}",
          ask: "After the error, <code>fetch_data()</code> returns <code>{}</code>. What should <code>main()</code> do with an empty result?",
          answer: "It should check for the empty result and stop with a clear message, or tell the user that there are no results. The program should not crash."
        },
        {
          title: "Process the data: keep the fields you need",
          points: [
            "This sample data is copied from a real response, so you can work without calling the API.",
            "<code>process_data()</code> gets the list, loops over it, and builds a new, smaller dictionary for each record.",
            "Use your own clear key names, such as <code>\"name\"</code> instead of <code>\"strMeal\"</code>.",
            "<code>.get(key, default)</code> returns the default when the key is missing, so the loop does not crash with a <code>KeyError</code>."
          ],
          code: `data = {
    "meals": [
        {"idMeal": "52973", "strMeal": "Leblebi Soup", "strCategory": "Vegetarian", "strArea": "Tunisian"},
        {"idMeal": "53546", "strMeal": "Black Bean soup", "strCategory": "Starter", "strArea": None},
        {"idMeal": "52954", "strMeal": "Hot and Sour Soup", "strCategory": "Pork", "strArea": "Chinese"},
    ]
}


def process_data(data):
    """Keep only the fields this program uses. Returns a list of dictionaries."""
    meals = data.get("meals", [])
    results = []
    for meal in meals:
        results.append({
            "name": meal.get("strMeal", "Unknown"),
            "category": meal.get("strCategory", "Unknown"),
            "area": meal.get("strArea", "Unknown"),
        })
    return results


for result in process_data(data):
    print(result)`,
          ask: "Run the code. The second recipe shows <code>'area': None</code>, but line 18 has the default <code>\"Unknown\"</code>. Why?",
          answer: "The key <code>\"strArea\"</code> exists, and its value is <code>None</code>. <code>.get()</code> uses the default only when the key is missing. The next slide shows how to handle <code>None</code>."
        },
        {
          title: "Missing keys and None values",
          points: [
            "<code>or</code> gives the value on its left when that value is truthy. Otherwise, it gives the value on its right.",
            "<code>None</code> and <code>\"\"</code> are falsy. So <code>meal.get(\"strArea\") or \"Unknown\"</code> handles a missing key, a <code>None</code> value, and an empty string.",
            "Use the same idea for the list of records: <code>data.get(\"meals\") or []</code>. TheMealDB returns <code>{\"meals\": null}</code> when nothing matches."
          ],
          table: {
            head: ["Code", "Key is missing", "Value is None"],
            rows: [
              ["<code>meal[\"strArea\"]</code>", "<code>KeyError</code>", "<code>None</code>"],
              ["<code>meal.get(\"strArea\", \"Unknown\")</code>", "<code>\"Unknown\"</code>", "<code>None</code>"],
              ["<code>meal.get(\"strArea\") or \"Unknown\"</code>", "<code>\"Unknown\"</code>", "<code>\"Unknown\"</code>"]
            ]
          },
          code: `meal = {"strMeal": "Black Bean soup", "strArea": None}

print(meal.get("strArea", "Unknown"))
print(meal.get("strArea") or "Unknown")
print(meal.get("strTags") or "No tags")
print(meal.get("strCategory", "Unknown"))`,
          ask: "Line 3 and line 6 both use a default. Why does line 6 print the default and line 3 does not?",
          answer: "<code>meal</code> has no <code>\"strCategory\"</code> key, so <code>.get()</code> uses the default on line 6. On line 3, the key <code>\"strArea\"</code> exists with the value <code>None</code>."
        }
      ]
    },
    {
      id: "tests",
      title: "Test your processing function",
      slides: [
        {
          title: "A test is a function that uses assert",
          points: [
            "A <strong>test</strong> is a function that runs your code with known input and checks the result.",
            "<code>assert</code> checks that something is True. If it is False, Python raises an <code>AssertionError</code>. You learned <code>assert</code> in Week 8.",
            "Test <code>process_data()</code> with sample records copied from a real response. The test does not call the API, so it is fast and gives the same result every time.",
            "Include a record with a missing or <code>None</code> value. Bugs often happen with these records."
          ],
          code: `def process_data(data):
    meals = data.get("meals") or []
    results = []
    for meal in meals:
        results.append({
            "name": meal.get("strMeal") or "Unknown",
            "area": meal.get("strArea") or "Unknown",
        })
    return results


SAMPLE = {"meals": [{"strMeal": "Black Bean soup", "strArea": None}]}


def test_none_area_becomes_unknown():
    results = process_data(SAMPLE)
    assert results[0]["area"] == "Unknown"


def test_no_matches_gives_empty_list():
    assert process_data({"meals": None}) == []


test_none_area_becomes_unknown()
test_no_matches_gives_empty_list()
print("All tests passed.")`,
          ask: "Change line 7 to <code>\"area\": meal.get(\"strArea\", \"Unknown\"),</code> and run the code. What happens?",
          answer: "Python raises an <code>AssertionError</code> in <code>test_none_area_becomes_unknown()</code>. The test found the <code>None</code> bug before a user did."
        },
        {
          title: "Run your tests with pytest",
          steps: [
            "Activate your virtual environment. Install pytest with <code>pip install pytest</code>, and then run <code>pip freeze &gt; requirements.txt</code>.",
            "Create a file named <code>test_main.py</code> in the same folder as <code>main.py</code>.",
            "Import your function: <code>from main import process_data</code>.",
            "Start the name of every test function with <code>test_</code>. pytest finds these functions and runs them for you.",
            "In the terminal, run <code>pytest -q</code>. The <code>-q</code> option shows a short report."
          ],
          note: "Your <code>main.py</code> uses <code>if __name__ == \"__main__\":</code>, so importing it does not start your CLI.",
          run: false,
          code: `from main import process_data

SAMPLE = {
    "meals": [
        {"idMeal": "52973", "strMeal": "Leblebi Soup", "strCategory": "Vegetarian", "strArea": "Tunisian"},
        {"idMeal": "53546", "strMeal": "Black Bean soup", "strCategory": "Starter", "strArea": None},
    ]
}


def test_keeps_only_chosen_fields():
    results = process_data(SAMPLE)
    assert results[0] == {"name": "Leblebi Soup", "category": "Vegetarian", "area": "Tunisian"}


def test_null_area_becomes_unknown():
    results = process_data(SAMPLE)
    assert results[1]["area"] == "Unknown"


def test_no_matches_gives_empty_list():
    assert process_data({"meals": None}) == []`,
          output: "...                                                                      [100%]\n3 passed in 0.01s",
          ask: "Each dot in the output stands for one test that passed. What do you think a failing test shows instead of a dot?",
          answer: "It shows the letter <code>F</code>, and then a report about the failure. The next slide shows one."
        },
        {
          title: "Read a failing test",
          points: [
            "Here, line 9 of <code>main.py</code> uses <code>.get(\"strArea\", \"Unknown\")</code>, so it keeps <code>None</code> values.",
            "Read the report from the bottom up, as you read an error message. The summary line names the test that failed.",
            "The line that starts with <code>&gt;</code> is the <code>assert</code> that failed. The line that starts with <code>E</code> shows the two values that Python compared.",
            "<code>assert None == 'Unknown'</code> means that your function returned <code>None</code>, and the test expected <code>'Unknown'</code>."
          ],
          run: false,
          code: `def process_data(data):
    """Keep only the fields this program uses. Returns a list of dictionaries."""
    meals = data.get("meals") or []
    results = []
    for meal in meals:
        results.append({
            "name": meal.get("strMeal") or "Unknown",
            "category": meal.get("strCategory") or "Unknown",
            "area": meal.get("strArea", "Unknown"),
        })
    return results`,
          output: ".F.                                                                      [100%]\n=================================== FAILURES ===================================\n________________________ test_null_area_becomes_unknown ________________________\n\n    def test_null_area_becomes_unknown():\n        results = process_data(SAMPLE)\n>       assert results[1][\"area\"] == \"Unknown\"\nE       AssertionError: assert None == 'Unknown'\n\ntest_main.py:18: AssertionError\n=========================== short test summary info ============================\nFAILED test_main.py::test_null_area_becomes_unknown - AssertionError: assert ...\n1 failed, 2 passed in 0.03s",
          ask: "Which line of <code>main.py</code> needs to change, and how?",
          answer: "Line 9 does. Change it to <code>\"area\": meal.get(\"strArea\") or \"Unknown\",</code> and run <code>pytest -q</code> again."
        }
      ]
    },
    {
      id: "cli",
      title: "Build the CLI",
      slides: [
        {
          title: "One meaningful interaction",
          points: [
            "Your CLI needs one interaction. Make one interaction work well before you add a second one.",
            "You can use <code>input()</code> or <code>argparse</code>. The filtering code is the same for both. This slide uses <code>input()</code>.",
            "Use <code>.strip().lower()</code> on the input and <code>.lower()</code> on the field. Then <code>vegetarian</code> matches <code>Vegetarian</code>."
          ],
          table: {
            head: ["Interaction", "Example with recipes"],
            rows: [
              ["Filter by a field", "Show every soup in the category that the user types."],
              ["Look up one record", "Show the details of one recipe by its name."],
              ["Compare two records", "Show two recipes side by side."]
            ]
          },
          code: `records = [
    {"name": "Leblebi Soup", "category": "Vegetarian", "area": "Tunisian"},
    {"name": "Black Bean soup", "category": "Starter", "area": "Unknown"},
    {"name": "Egg Drop Soup", "category": "Vegetarian", "area": "Chinese"},
    {"name": "Hot and Sour Soup", "category": "Pork", "area": "Chinese"},
]

query = input("Category to show: ").strip().lower()
matches = [r for r in records if r["category"].lower() == query]

for match in matches:
    print(f"{match['name']} ({match['area']})")`,
          inputs: "vegetarian",
          ask: "Change the input to <code>PORK</code> and run the code again. Which parts of lines 8 and 9 make that input work?",
          answer: "<code>.strip().lower()</code> on line 8 changes the input to <code>pork</code>. <code>.lower()</code> on line 9 changes each category to lowercase before Python compares them."
        },
        {
          title: "Display results for people",
          points: [
            "A raw dictionary, such as <code>{'name': 'Leblebi Soup', ...}</code>, is hard to read. Print each field with a label.",
            "Check for an empty list first, and tell the user that nothing matched.",
            "Separator lines show where one record ends and the next record starts.",
            "For large numbers, <code>{value:,}</code> adds commas. For example, <code>f\"{1500000:,}\"</code> gives <code>1,500,000</code>."
          ],
          code: `def display_results(results):
    """Print each result with labels."""
    if not results:
        print("No recipes found.")
        return

    print(f"{len(results)} recipe(s) found")
    print("-" * 30)
    for r in results:
        print(r["name"])
        print(f"  Category: {r['category']}")
        print(f"  Area:     {r['area']}")
        print("-" * 30)


display_results([
    {"name": "Leblebi Soup", "category": "Vegetarian", "area": "Tunisian"},
    {"name": "Egg Drop Soup", "category": "Vegetarian", "area": "Chinese"},
])
display_results([])`,
          ask: "Why does <code>display_results()</code> check <code>if not results</code> first?",
          answer: "Without the check, an empty list prints \"0 recipe(s) found\" and a line of dashes. \"No recipes found.\" tells the user clearly that the search worked and nothing matched."
        },
        {
          title: "Handle unexpected input",
          points: [
            "Users type things that you do not expect. Your program should show a helpful message and continue.",
            "For empty input, check <code>if not answer:</code>.",
            "For a number, put <code>int()</code> inside <code>try/except ValueError</code>.",
            "A <code>while True</code> loop lets the user try again. Give the user a way to quit, and use <code>break</code> to end the loop."
          ],
          code: `names = ["Leblebi Soup", "Black Bean soup", "Egg Drop Soup", "Hot and Sour Soup"]

while True:
    answer = input("How many recipes do you want to see? (q to quit) ").strip()
    if answer.lower() == "q":
        print("Goodbye!")
        break
    if not answer:
        print("Please type a number.")
        continue
    try:
        count = int(answer)
    except ValueError:
        print(f"'{answer}' is not a whole number.")
        continue
    if count < 1:
        print("Please type a number of 1 or more.")
        continue
    for name in names[:count]:
        print("-", name)`,
          inputs: "two\n\n2\nq",
          ask: "Look at the Input box. Which answers printed a message instead of crashing the program?",
          answer: "<code>two</code> printed \"'two' is not a whole number.\" The empty answer printed \"Please type a number.\" Then <code>2</code> showed two recipes, and <code>q</code> ended the loop."
        }
      ]
    }
  ],

  // ------------------------------------------------------------------
  // PREDICT-THEN-CHECK
  // ------------------------------------------------------------------
  predict: [
    {
      title: "The same dictionary three times",
      concept: "Create a new dictionary in each loop",
      code: `meals = [{"strMeal": "Leblebi Soup"}, {"strMeal": "Egg Drop Soup"}, {"strMeal": "Split Pea Soup"}]
results = []
clean = {}
for meal in meals:
    clean["name"] = meal["strMeal"]
    results.append(clean)
print(results)`,
      output: "[{'name': 'Split Pea Soup'}, {'name': 'Split Pea Soup'}, {'name': 'Split Pea Soup'}]",
      explain: [
        "Line 3 creates <strong>one</strong> dictionary, before the loop starts.",
        "Each time the loop runs, line 5 changes the name in that same dictionary, and line 6 adds that same dictionary to the list again.",
        "The list holds the same dictionary three times. It shows the last name that the loop stored.",
        "To fix it, build a new dictionary inside the loop: <code>results.append({\"name\": meal[\"strMeal\"]})</code>."
      ]
    },
    {
      title: "Only one result",
      concept: "Where return goes",
      code: `def process_data(meals):
    results = []
    for meal in meals:
        results.append(meal["strMeal"].upper())
        return results


print(process_data([{"strMeal": "Leblebi Soup"}, {"strMeal": "Egg Drop Soup"}, {"strMeal": "Split Pea Soup"}]))`,
      output: "['LEBLEBI SOUP']",
      explain: [
        "<code>return</code> on line 5 is indented inside the <code>for</code> loop.",
        "<code>return</code> ends the function immediately, so the loop stops after the first record.",
        "Move <code>return results</code> four spaces to the left, so it runs after the loop finishes."
      ]
    },
    {
      title: "Default or None?",
      concept: ".get() with None and empty values",
      code: `meal = {"strMeal": "Black Bean soup", "strArea": None, "strTags": ""}
print(meal.get("strArea", "Unknown"))
print(meal.get("strTags", "No tags"))
print(meal.get("strTags") or "No tags")
print(meal.get("strSource", "No source"))`,
      output: "None\n\nNo tags\nNo source",
      explain: [
        "Line 2: the key <code>\"strArea\"</code> exists, so <code>.get()</code> returns its value, <code>None</code>.",
        "Line 3: the key <code>\"strTags\"</code> exists, so <code>.get()</code> returns the empty string. The output is an empty line.",
        "Line 4: the empty string is falsy, so <code>or</code> gives <code>\"No tags\"</code>.",
        "Line 5: the key <code>\"strSource\"</code> is missing, so <code>.get()</code> returns the default."
      ]
    },
    {
      title: "No matches?",
      concept: "Case-sensitive comparison",
      code: `records = [
    {"name": "Egg Drop Soup", "area": "Chinese"},
    {"name": "Hot and Sour Soup", "area": "Chinese"},
]
query = "chinese"
matches = [r["name"] for r in records if r["area"] == query]
print(len(matches))
print(matches)`,
      output: "0\n[]",
      explain: [
        "<code>==</code> compares strings exactly, including uppercase and lowercase letters.",
        "<code>\"Chinese\" == \"chinese\"</code> is False, so no record matches.",
        "Python does not raise an error. The user sees no results, which is confusing.",
        "To fix it, compare lowercase on both sides: <code>r[\"area\"].lower() == query.lower()</code>."
      ]
    }
  ],

  // ------------------------------------------------------------------
  // ERROR DETECTIVE
  // traceback: real Python 3.12 output (file renamed to main.py)
  // ------------------------------------------------------------------
  errorDetective: [
    {
      title: "The missing key",
      code: `meals = [
    {"strMeal": "Leblebi Soup", "strArea": "Tunisian"},
    {"strMeal": "Creamy Corn Soup"},
]

for meal in meals:
    print(meal["strMeal"], "-", meal["strArea"])`,
      traceback: "Leblebi Soup - Tunisian\nTraceback (most recent call last):\n  File \"main.py\", line 7, in <module>\n    print(meal[\"strMeal\"], \"-\", meal[\"strArea\"])\n                                ~~~~^^^^^^^^^^^\nKeyError: 'strArea'",
      where: 7,
      what: "KeyError",
      why: "The second record has no <code>\"strArea\"</code> key. Square brackets raise a <code>KeyError</code> when a key is missing. The first record printed, and then the program stopped.",
      fix: `meals = [
    {"strMeal": "Leblebi Soup", "strArea": "Tunisian"},
    {"strMeal": "Creamy Corn Soup"},
]

for meal in meals:
    print(meal["strMeal"], "-", meal.get("strArea") or "Unknown")`,
      takeaway: "A <code>KeyError</code> shows the missing key, here <code>'strArea'</code>. APIs often leave fields out of some records, so use <code>.get()</code> for any field that can be missing."
    },
    {
      title: "Looping over the wrong thing",
      code: `data = {"meals": [{"strMeal": "Leblebi Soup"}, {"strMeal": "Egg Drop Soup"}]}


def process_data(data):
    results = []
    for meal in data:
        results.append(meal.get("strMeal"))
    return results


print(process_data(data))`,
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 11, in <module>\n    print(process_data(data))\n          ^^^^^^^^^^^^^^^^^^\n  File \"main.py\", line 7, in process_data\n    results.append(meal.get(\"strMeal\"))\n                   ^^^^^^^^\nAttributeError: 'str' object has no attribute 'get'",
      where: 7,
      what: "AttributeError",
      why: "A <code>for</code> loop over a dictionary gives you its <strong>keys</strong>. Here, the only key is the string <code>\"meals\"</code>, and a string has no <code>.get()</code> method.",
      fix: `data = {"meals": [{"strMeal": "Leblebi Soup"}, {"strMeal": "Egg Drop Soup"}]}


def process_data(data):
    results = []
    for meal in data.get("meals") or []:
        results.append(meal.get("strMeal"))
    return results


print(process_data(data))`,
      takeaway: "The error is on line 7, but the cause is on line 6. When you see <code>'str' object has no attribute</code>, check what your loop goes over. Print <code>type(data)</code> and <code>data.keys()</code> to find the list."
    },
    {
      title: "No soup today",
      code: `data = {"meals": None}


def process_data(data):
    meals = data.get("meals", [])
    results = []
    for meal in meals:
        results.append(meal.get("strMeal"))
    return results


print(process_data(data))`,
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 12, in <module>\n    print(process_data(data))\n          ^^^^^^^^^^^^^^^^^^\n  File \"main.py\", line 7, in process_data\n    for meal in meals:\nTypeError: 'NoneType' object is not iterable",
      where: 7,
      what: "TypeError",
      why: "TheMealDB returns <code>{\"meals\": null}</code> when no recipe matches the search. The key exists, so <code>.get()</code> returns <code>None</code> instead of <code>[]</code>. A <code>for</code> loop cannot go over <code>None</code>.",
      fix: `data = {"meals": None}


def process_data(data):
    meals = data.get("meals") or []
    results = []
    for meal in meals:
        results.append(meal.get("strMeal"))
    return results


print(process_data(data))`,
      takeaway: "Test your program with a search that matches nothing. Many APIs return <code>null</code>, an empty list, or a different shape when there are no results."
    },
    {
      title: "Not a number",
      code: `names = ["Leblebi Soup", "Egg Drop Soup", "Split Pea Soup"]
count = int(input("How many recipes do you want to see? "))
for name in names[:count]:
    print("-", name)`,
      input: "three",
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 2, in <module>\n    count = int(input(\"How many recipes do you want to see? \"))\n            ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\nValueError: invalid literal for int() with base 10: 'three'",
      where: 2,
      what: "ValueError",
      why: "The user typed the word <code>three</code>. <code>int()</code> can convert only text that contains a whole number, such as <code>\"3\"</code>.",
      fix: `names = ["Leblebi Soup", "Egg Drop Soup", "Split Pea Soup"]
answer = input("How many recipes do you want to see? ")
try:
    count = int(answer)
    for name in names[:count]:
        print("-", name)
except ValueError:
    print(f"'{answer}' is not a whole number. Please type a number, such as 3.")`,
      fixInput: "three",
      takeaway: "The rubric requires a CLI that handles unexpected input without crashing. Test every prompt with an empty answer, a word, and a number that is too large."
    }
  ],

  // ------------------------------------------------------------------
  // AI CODE REVIEW
  // ------------------------------------------------------------------
  aiReview: [
    {
      title: "The processing function that prints",
      section: "Phase 1: Core Program",
      request: "Write a process_data function that gets the name, category, and area from my recipe API data.",
      requirements: [
        "Takes the API response as a parameter and <strong>returns</strong> a list of dictionaries",
        "Keeps only the fields that the program uses",
        "Does not crash when a field is missing or <code>None</code>, or when nothing matches",
        "Does one job: the display function does the printing"
      ],
      code: `data = {
    "meals": [
        {"idMeal": "52973", "strMeal": "Leblebi Soup", "strCategory": "Vegetarian", "strArea": "Tunisian"},
        {"idMeal": "52954", "strMeal": "Hot and Sour Soup", "strCategory": "Pork", "strArea": "Chinese"},
    ]
}


def process_data(data):
    for meal in data["meals"]:
        print("Name:", meal["strMeal"])
        print("Category:", meal["strCategory"])
        print("Area:", meal["strArea"])
        print()


process_data(data)`,
      sampleOutput: "Name: Leblebi Soup\nCategory: Vegetarian\nArea: Tunisian\n\nName: Hot and Sour Soup\nCategory: Pork\nArea: Chinese",
      issues: [
        {
          lines: [9, 11, 12, 13, 14],
          title: "It prints instead of returning a list",
          detail: "The function has no <code>return</code>, so it returns <code>None</code>. Your CLI cannot filter or display results that were only printed. Build a list of dictionaries and return it."
        },
        {
          lines: [10],
          title: "It crashes when nothing matches",
          detail: "When a search matches nothing, the API returns <code>{\"meals\": null}</code>. Then line 10 tries to loop over <code>None</code> and raises a <code>TypeError</code>. Use <code>data.get(\"meals\") or []</code>."
        },
        {
          lines: [11, 12, 13],
          title: "It does not handle missing or None values",
          detail: "In TheMealDB, <code>strArea</code> is <code>None</code> for some recipes, so this code would print <code>Area: None</code>. With an API that leaves keys out, the square brackets would raise a <code>KeyError</code>. Use <code>.get()</code> with <code>or</code> and a default."
        }
      ],
      strengths: [
        "It finds the list of records in the right place, under <code>\"meals\"</code>.",
        "It uses only the fields that the request asked for.",
        "The labels make the output easy to read."
      ],
      followUp: "The output looks clean. Why would your CLI still not work with this function? What would you add to the request so the AI returns a list?"
    },
    {
      title: "The test that calls the API",
      section: "Testing the processing function",
      request: "Write a pytest test for my recipe program.",
      requirements: [
        "Tests <code>process_data()</code> with sample records copied from a real response",
        "Does <strong>not</strong> call the API",
        "Checks the actual field values, not only how many results there are",
        "Includes a record with a missing or <code>None</code> value"
      ],
      run: false,
      code: `from main import fetch_data, process_data


def test_program_works():
    data = fetch_data("soup")
    results = process_data(data)
    assert len(results) > 0`,
      sampleOutput: ".                                                                        [100%]\n1 passed in 0.46s",
      issues: [
        {
          lines: [5],
          title: "It calls the real API",
          detail: "The test needs the internet, takes longer, and can fail when the API is down. The data can also change over time. If your API has a request limit, every test run uses part of it. Use sample records instead."
        },
        {
          lines: [7],
          title: "It checks only the number of results",
          detail: "This test passes even if every field is wrong or <code>None</code>. Check real values, for example <code>assert results[0][\"name\"] == \"Leblebi Soup\"</code>."
        },
        {
          lines: [4, 5, 6, 7],
          title: "It does not test a missing or None value",
          detail: "The bugs in a processing function usually happen with incomplete records. Add a sample record with <code>\"strArea\": None</code>, and check that the result is your default."
        }
      ],
      strengths: [
        "The test function name starts with <code>test_</code>, so pytest finds it.",
        "It imports the functions from <code>main.py</code> instead of copying them."
      ],
      followUp: "This test passed. Does that prove that <code>process_data()</code> is correct? Which sample record would you add first?"
    },
    {
      title: "The lookup that crashes",
      section: "Phase 2: CLI Tool",
      request: "Write a CLI where the user types a recipe name and sees its details.",
      requirements: [
        "Accepts user input and has one meaningful interaction (look up a record)",
        "Displays the result in a readable, formatted way",
        "Handles unexpected input without crashing: empty input, a different case, and no match"
      ],
      code: `records = [
    {"name": "Leblebi Soup", "category": "Vegetarian", "area": "Tunisian"},
    {"name": "Egg Drop Soup", "category": "Vegetarian", "area": "Chinese"},
    {"name": "Hot and Sour Soup", "category": "Pork", "area": "Chinese"},
]

name = input("Recipe name: ")
match = [r for r in records if r["name"] == name][0]
print(match)`,
      testInput: "egg drop soup",
      sampleInput: "Egg Drop Soup",
      sampleOutput: "Recipe name: Egg Drop Soup\n{'name': 'Egg Drop Soup', 'category': 'Vegetarian', 'area': 'Chinese'}",
      issues: [
        {
          lines: [8],
          title: "It crashes when nothing matches",
          detail: "If no record matches, the list is empty, and <code>[0]</code> raises an <code>IndexError</code>. This also happens with empty input. Check whether the list is empty before you use it."
        },
        {
          lines: [7, 8],
          title: "The comparison is case-sensitive",
          detail: "A user who types <code>egg drop soup</code> gets an <code>IndexError</code>. Use <code>.strip().lower()</code> on the input and <code>.lower()</code> on the name."
        },
        {
          lines: [9],
          title: "It prints a raw dictionary",
          detail: "The rubric asks for readable, formatted output. Print each field with a label, as a display function does."
        }
      ],
      strengths: [
        "The list comprehension that finds the match is short and clear.",
        "It works when the user types the exact name."
      ],
      followUp: "The AI tested only the exact name. Which three inputs would you test next, and what should each one show?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "Is your virtual environment active? Look for <code>(.venv)</code> at the start of the terminal prompt before you run <code>pip</code> or <code>python</code>.", tag: "ModuleNotFoundError" },
      { q: "If your API needs a key, is the environment variable set in <strong>this</strong> terminal? A missing key gives a 401 error.", tag: "401" },
      { q: "Did you print <code>type(data)</code> and <code>data.keys()</code> to find where the list of records is?", tag: "Response shape" },
      { q: "Does your loop go over the list of records, and not over the top-level dictionary?", tag: "AttributeError" },
      { q: "Do you use square brackets for a field that can be missing? Use <code>.get()</code>.", tag: "KeyError" },
      { q: "Can a value be <code>None</code>? <code>.get(key, default)</code> does not replace <code>None</code>. Use <code>.get(key) or default</code>.", tag: "None values" },
      { q: "Does each function that should return data have a <code>return</code> line after the loop, and not inside it?", tag: "NoneType" },
      { q: "Does your <code>try</code> block wrap only the request lines, and does the <code>except</code> block return an empty value?", tag: "Error handling" },
      { q: "Do you use <code>.strip()</code> and <code>.lower()</code> on both sides of a comparison? Is <code>int(input())</code> inside <code>try/except ValueError</code>?", tag: "CLI input" },
      { q: "Does your test call the API? Use sample records copied from a real response instead.", tag: "pytest" }
    ],
    submitChecklist: [
      "Your program fetches data with requests, calls raise_for_status(), and returns the data.",
      "A connection error or a bad status code shows a clear message, not a traceback.",
      "Your processing function returns a list of dictionaries with only the fields you use.",
      "Fetching, processing, and displaying are in separate functions with parameters and return values.",
      "The CLI accepts input and has at least one interaction: filter, look up, or compare.",
      "Results are printed with labels, not as raw dictionaries.",
      "Empty input, no matches, and a word instead of a number do not crash the program.",
      "If your API needs a key, the key is in an environment variable and not in your code.",
      "main.py, requirements.txt (with requests), and README.md (title, API, how to install and run, CLI description) are in the repository.",
      "Your branch is week-10-final-project, you have at least three commits, and the pull request description says what you built, which API you used, and has your video link."
    ]
  }
});

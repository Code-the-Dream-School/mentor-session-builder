/*
  Python Intro — Week 11: Final Project Part II
  ---------------------------------------------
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

  Example data: TheMealDB recipe API (the same example as Week 10). Records
  marked as real are copied from a real response (December 2026). The
  cleaning slides change a few values on purpose, and the slide says so.

  Taught by the end of Week 11 (cumulative): Weeks 1–10 (types, input/print,
  f-strings, if/elif/else, truthy/falsy, lists, dicts with [] and .get(),
  loops, list comprehensions, functions, if __name__ == "__main__",
  open()/with, csv reader/DictReader/writer/DictWriter with newline="",
  os (getcwd, path.exists, path.join, listdir), datetime (now, strftime),
  argparse, try/except, assert, venv/pip/requirements.txt, pytest
  (Week 8), requests, json.load() (Week 9) and json.dump() (Week 10),
  the fetch_data / process_data / display_results / main structure,
  {value:,}, test_main.py with tests for process_data() (Week 10), the
  python-intro-final-project repository and week-10-final-project branch)
  + Week 11: matplotlib.pyplot (bar, xlabel, ylabel, title,
  xticks(rotation, ha), tight_layout, savefig, show), a per-field cleaning
  framework (.get() defaults, try/except (ValueError, TypeError)
  conversion, skip or fill), and testing the extension: a data function
  (chart data for Option A, cleaning for Option B) tested with at least
  three pytest tests in test_main.py, separate from the drawing or export
  function, which students check by opening the PNG or CSV file.
  NOT taught: other parts of the json module, classes, lambda, generator
  expressions, pandas, other matplotlib chart types or styling,
  plt.close(), pytest fixtures and parametrize, testing image or CSV files.
  The live editor cannot run matplotlib or pytest, so those slides use
  run: false with output recorded from a real run (matplotlib 3.11.2,
  pytest 9.2.0, Python 3.12). The csv examples run in the editor, which
  shows the files they create. Test slides that run in the editor call
  each test function at the bottom, because the editor has no pytest.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 11,
  title: "Final Project Part II",
  environment: "VS Code and the terminal",

  objectives: [
    "Extend my Week 10 project with a new feature from one track",
    "(Option A) Build a chart from my API data with matplotlib, label it, and save it as a PNG file",
    "(Option B) Clean fields from my API data and export the results to a CSV file with csv.DictWriter",
    "Write at least three pytest tests for the function that prepares my chart data or cleans my data"
  ],

  beforeNextSession: [
    "Keep working in your python-intro-final-project repository, on the week-10-final-project branch. Run git remote -v to check.",
    "Choose one track, Option A or Option B, and put the extension code in its own functions.",
    "Use at least one standard library module besides csv, such as os or datetime.",
    "Add at least three tests for your extension's data function to test_main.py, next to your Week 10 tests. Option A: a normal case, an empty list, and one more risk. Option B: one test for each cleaning decision.",
    "Run pytest, and make sure that all tests from both weeks pass.",
    "Option A: commit the chart's PNG file, add matplotlib to requirements.txt, and add a ## Visualization section to README.md.",
    "Option B: commit a sample CSV file, and add a ## Data Cleaning Decisions section to README.md.",
    "Update README.md with your extension track, your written explanation, and your video link.",
    "Commit in small steps. Do not squash your Week 10 commits. Push to your branch to update your pull request.",
    "Record a 2 to 4 minute video of your running project. Explain one decision, show the test that checks it, and run pytest. Add the link to the pull request description and to README.md.",
    "In the pull request description, say which option you chose and what the extension adds.",
    "Submit the link to your python-intro-final-project repository with the button at the bottom of the lesson page. This week, you submit a repository link, not a pull request link.",
    "If you are stuck, post your error message in your class discussion channel on Slack."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, standup,
  // teach-<section id>, predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["standup", 10], ["teach-track", 5], ["teach-chart", 10],
      ["teach-pipeline", 10], ["teach-testing", 10], ["bugClinic", 10], ["wrapup", 5]
    ],
    mid: [
      ["standup", 10], ["teach-testing", 10], ["errorDetective", 10],
      ["aiReview", 15], ["bugClinic", 10], ["wrapup", 5]
    ],
    late: [
      ["standup", 10], ["bugClinic", 40], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // PROJECT STAND-UP: the three questions for this phase of the project
  // ------------------------------------------------------------------
  standup: {
    prompts: [
      "Which track did you choose, Option A or Option B? What did you finish since the last session?",
      "What will you work on next: the extension, its tests, the README, or the video?",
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
      id: "track",
      title: "Choose your track",
      slides: [
        {
          title: "Two tracks: choose one",
          points: [
            "Both tracks add a new layer to your Week 10 project. Do only one track.",
            "Neither track is harder than the other. They involve different kinds of work, so choose the one that interests you more."
          ],
          table: {
            head: ["", "Option A: Visualization", "Option B: Data pipeline"],
            rows: [
              ["What you build", "A bar chart that answers a question about your data", "A function that cleans your data, and a CSV export"],
              ["New tool", "<code>matplotlib</code>, a new library", "None. You used <code>csv.DictWriter</code> in Week 7."],
              ["What you submit", "A PNG file of the chart", "A sample CSV file"],
              ["What you test", "The function that prepares the chart data", "The cleaning function: one test for each decision"],
              ["README section", "<code>## Visualization</code>", "<code>## Data Cleaning Decisions</code>"]
            ]
          },
          ask: "You want a reader to see which category has the most recipes in one look. Which option fits better?",
          answer: "Option A fits better, because a bar chart shows that comparison quickly. Option B fits better when a spreadsheet or another program needs to use your data."
        },
        {
          title: "Check your Week 10 project first",
          steps: [
            "Your Week 10 program runs from start to finish without errors.",
            "Your fetch function returns data from your API.",
            "Your processing function returns a list of dictionaries with the fields you need.",
            "pytest runs your Week 10 tests in <code>test_main.py</code>, and they all pass.",
            "Your CLI accepts user input and displays results.",
            "All Week 10 work is committed, and your pull request is open.",
            "<code>git remote -v</code> shows <code>python-intro-final-project</code>. Your project is not in your homework repository."
          ],
          ask: "Why should you fix Week 10 problems before you start the extension?",
          answer: "The extension uses the data from your processing function. If that data is wrong, the chart or the CSV file is wrong too, and the bug is harder to find."
        },
        {
          title: "Rules for both tracks",
          points: [
            "Put the extension code in its own functions, with parameters and return values. Call those functions from <code>main()</code>.",
            "Use at least one standard library module besides <code>csv</code>. For example, use <code>datetime</code> to add the date to a file name, or <code>os</code> to work with file paths.",
            "Add at least three pytest tests for your extension's data function to <code>test_main.py</code>. Keep your Week 10 tests.",
            "Commit in small steps, and do not squash your Week 10 commits.",
            "Record a 2 to 4 minute video. Run the whole project, show your chart or CSV file, and explain one decision you made. Then show the test that checks that decision, and run pytest."
          ],
          code: `import os
from datetime import datetime


def make_filename(base, extension):
    """Return a file name that includes today's date, such as soups_2026-12-17.csv."""
    today = datetime.now().strftime("%Y-%m-%d")
    return f"{base}_{today}.{extension}"


filename = make_filename("soups", "csv")
print(filename)
print("Does the file exist yet?", os.path.exists(filename))`,
          ask: "Does <code>matplotlib</code> count as the standard library module for this rule?",
          answer: "It does not count. You install matplotlib with pip, so it is a third-party package. Standard library modules, such as <code>os</code> and <code>datetime</code>, come with Python."
        }
      ]
    },
    {
      id: "chart",
      title: "Option A: Build a chart",
      slides: [
        {
          title: "Your first chart",
          points: [
            "Install matplotlib in your virtual environment with <code>pip install matplotlib</code>. Then run <code>pip freeze &gt; requirements.txt</code>.",
            "Run a small example with made-up data first. Then you learn the pattern before you use your project data.",
            "Run this example on your own computer. The live editor cannot run matplotlib."
          ],
          table: {
            head: ["Call", "What it does"],
            rows: [
              ["<code>plt.bar(labels, values)</code>", "Draws a bar chart. <code>labels</code> is a list of strings, and <code>values</code> is a list of numbers."],
              ["<code>plt.xlabel()</code>, <code>plt.ylabel()</code>", "Label the x-axis and the y-axis"],
              ["<code>plt.title()</code>", "Adds a title"],
              ["<code>plt.tight_layout()</code>", "Adjusts the spacing so labels are not cut off"],
              ["<code>plt.savefig(\"name.png\")</code>", "Saves the chart as a PNG file"]
            ]
          },
          run: false,
          code: `import matplotlib.pyplot as plt

labels = ["Mon", "Tue", "Wed", "Thu", "Fri"]
values = [3, 5, 2, 6, 4]

plt.bar(labels, values)
plt.xlabel("Day")
plt.ylabel("Cups of tea")
plt.title("Cups of Tea per Day")
plt.tight_layout()
plt.savefig("tea_chart.png")
print("Saved tea_chart.png")`,
          output: "Saved tea_chart.png",
          ask: "Which line creates the PNG file?",
          answer: "Line 11 does: <code>plt.savefig(\"tea_chart.png\")</code>. The file appears in the folder where you ran the program."
        },
        {
          title: "From records to labels and values",
          points: [
            "<code>plt.bar()</code> needs two lists: the labels and the values.",
            "Your data is a list of dictionaries. When each record already has a number, use list comprehensions, such as <code>[r[\"name\"] for r in records]</code>.",
            "When you need to count records, write a separate counting function. Keep the chart function for drawing only. The counting function is the data function that you test.",
            "Clean and filter the data in your processing function, not in the chart code."
          ],
          code: `records = [
    {"name": "Leblebi Soup", "category": "Vegetarian", "area": "Tunisian"},
    {"name": "Red Peas Soup", "category": "Beef", "area": "Jamaican"},
    {"name": "Egg Drop Soup", "category": "Vegetarian", "area": "Chinese"},
    {"name": "Split Pea Soup", "category": "Side", "area": "Canadian"},
    {"name": "Black Bean soup", "category": "Starter", "area": "Unknown"},
    {"name": "Fish Soup (Ukha)", "category": "Seafood", "area": "Russian"},
    {"name": "French Onion Soup", "category": "Side", "area": "France"},
    {"name": "Hot and Sour Soup", "category": "Pork", "area": "Chinese"},
]


def count_by_field(records, field):
    """Count how many records have each value of field. Returns a dictionary."""
    counts = {}
    for record in records:
        value = record.get(field) or "Unknown"
        counts[value] = counts.get(value, 0) + 1
    return counts


counts = count_by_field(records, "category")
labels = list(counts.keys())
values = list(counts.values())
print(labels)
print(values)`,
          ask: "Change <code>\"category\"</code> to <code>\"area\"</code> on line 22 and run the code. Which label has the largest value now?",
          answer: "<code>Chinese</code> has the largest value, 2. The counting function works for any field, because the field is a parameter."
        },
        {
          title: "Make the chart readable",
          points: [
            "The title states the question that the chart answers.",
            "Both axes have labels. Include units when they help, such as \"Population (millions)\".",
            "Long labels can overlap. <code>plt.xticks(rotation=45, ha=\"right\")</code> rotates them, and <code>plt.tight_layout()</code> keeps them inside the image.",
            "Call <code>plt.savefig()</code> before <code>plt.show()</code>. <code>plt.show()</code> is optional. If <code>plt.show()</code> runs first, the saved file can be blank."
          ],
          run: false,
          code: `import matplotlib.pyplot as plt


def make_chart(counts, filename):
    """Draw a bar chart from a dictionary of counts and save it as a PNG file."""
    labels = list(counts.keys())
    values = list(counts.values())

    plt.bar(labels, values)
    plt.xlabel("Recipe category")
    plt.ylabel("Number of soup recipes")
    plt.title("Which Categories Have the Most Soup Recipes?")
    plt.xticks(rotation=45, ha="right")
    plt.tight_layout()
    plt.savefig(filename)
    print(f"Saved the chart as {filename}")


counts = {"Vegetarian": 8, "Starter": 4, "Seafood": 4, "Side": 3,
          "Pork": 2, "Chicken": 2, "Beef": 1, "Lamb": 1}
make_chart(counts, "soup_categories.png")`,
          output: "Saved the chart as soup_categories.png",
          note: "These counts come from all 25 recipes in a real search for \"soup\". In your project, the counts come from your own function.",
          ask: "A window showed your chart, but the PNG file is blank. What is the most likely cause?",
          answer: "<code>plt.show()</code> ran before <code>plt.savefig()</code>. Move <code>plt.savefig()</code> above <code>plt.show()</code>."
        },
        {
          title: "Write the Visualization section",
          points: [
            "Add a <code>## Visualization</code> section to your <code>README.md</code>. Write 3 to 5 sentences in your own words.",
            "Answer three questions. Which question does the chart answer? What is the main takeaway? Why did you choose this type of chart?",
            "Explain your reasons. A list of the functions you called does not answer these questions."
          ],
          lang: "text",
          code: `## Visualization

This chart answers the question "Which categories have the most soup
recipes?" It uses all 25 soup recipes from TheMealDB. Vegetarian is the
largest category, with 8 recipes, which is twice as many as any other
category. I chose a bar chart because the categories have no order, and
bars make it easy to compare counts.`,
          ask: "Which sentence states the main takeaway?",
          answer: "The third sentence does: Vegetarian is the largest category, with twice as many recipes as any other category."
        }
      ]
    },
    {
      id: "pipeline",
      title: "Option B: Clean and export",
      slides: [
        {
          title: "Decide field by field",
          points: [
            "API data often has missing values, numbers stored as text, and placeholder values such as <code>\"N/A\"</code>.",
            "For every field in your CSV file, ask three questions. Can it be missing or <code>None</code>? Is its type the same in every record? Is the value useful?",
            "For a bad value, you can <strong>fill</strong> a default and keep the record, or you can <strong>skip</strong> the record.",
            "The first two records are real. The last two were changed to show common problems."
          ],
          code: `raw = [
    {"idMeal": "52973", "strMeal": "Leblebi Soup", "strCategory": "Vegetarian", "strArea": "Tunisian"},
    {"idMeal": "53546", "strMeal": "Black Bean soup", "strCategory": "Starter", "strArea": None},
    {"idMeal": "N/A", "strMeal": "Mystery Soup", "strCategory": "Side", "strArea": "Thai"},
    {"idMeal": "53487", "strMeal": "  ", "strCategory": "Starter", "strArea": None},
]

for meal in raw:
    print(meal["idMeal"], type(meal["idMeal"]), meal["strArea"])`,
          ask: "<code>idMeal</code> looks like a number. What type is it, and which value cannot become a number?",
          answer: "It is a <code>str</code> in every record. The value <code>\"N/A\"</code> cannot become a number, so you must decide what to do with that record."
        },
        {
          title: "Convert types safely",
          points: [
            "<code>int()</code> and <code>float()</code> raise an error when the value cannot be converted.",
            "A <code>ValueError</code> happens with text such as <code>\"N/A\"</code> or <code>\"\"</code>. A <code>TypeError</code> happens with <code>None</code>.",
            "Put the conversion in a small function with <code>try/except (ValueError, TypeError)</code>. Return a value that means \"no data\", such as <code>None</code>."
          ],
          code: `def to_int(value):
    """Convert value to an int. Returns None if it cannot be converted."""
    try:
        return int(value)
    except (ValueError, TypeError):
        return None


values = ["52973", 53546, None, "N/A", ""]
print([to_int(v) for v in values])`,
          ask: "Change line 5 to <code>except ValueError:</code> and run the code. Which value causes an error now?",
          answer: "<code>None</code> does. <code>int(None)</code> raises a <code>TypeError</code>, and the new line 5 catches only <code>ValueError</code>."
        },
        {
          title: "Clean the data: skip or fill",
          points: [
            "Put all cleaning steps in one function. It takes the raw records and returns a <strong>new</strong> list. It does not change the original records.",
            "This function skips a recipe with no name or no valid id, because those rows are not useful.",
            "It fills a missing category or area with <code>\"Unknown\"</code>, because the rest of the recipe is still useful.",
            "Write each decision and its reason in your README. Then write one test for each decision."
          ],
          code: `def to_int(value):
    """Convert value to an int. Returns None if it cannot be converted."""
    try:
        return int(value)
    except (ValueError, TypeError):
        return None


raw = [
    {"idMeal": "52973", "strMeal": "Leblebi Soup", "strCategory": "Vegetarian", "strArea": "Tunisian"},
    {"idMeal": "53546", "strMeal": "Black Bean soup", "strCategory": "Starter", "strArea": None},
    {"idMeal": "N/A", "strMeal": "Mystery Soup", "strCategory": "Side", "strArea": "Thai"},
    {"idMeal": "53487", "strMeal": "  ", "strCategory": "Starter", "strArea": None},
]


def clean_data(meals):
    """Return a new list of clean recipes. Skips recipes with no name or no valid id."""
    cleaned = []
    for meal in meals:
        name = (meal.get("strMeal") or "").strip()
        meal_id = to_int(meal.get("idMeal"))
        if not name or meal_id is None:
            continue
        cleaned.append({
            "id": meal_id,
            "name": name,
            "category": meal.get("strCategory") or "Unknown",
            "area": meal.get("strArea") or "Unknown",
        })
    return cleaned


clean = clean_data(raw)
print(f"Kept {len(clean)} of {len(raw)} recipes.")
for recipe in clean:
    print(recipe)`,
          ask: "Which two recipes did <code>clean_data()</code> skip, and why?",
          answer: "It skipped \"Mystery Soup\", because its id <code>\"N/A\"</code> is not a number. It also skipped the last record, because its name is only spaces, which <code>.strip()</code> turns into an empty string."
        },
        {
          title: "Export with csv.DictWriter",
          points: [
            "List the column names in <code>fieldnames</code>, in the order you want. Every dictionary must use exactly these keys.",
            "Open the file with <code>newline=\"\"</code>. Without it, some computers add a blank line between rows.",
            "Call <code>writer.writeheader()</code> before <code>writer.writerows()</code>, so the first row has the column names.",
            "Check for an empty list first. This example also uses <code>datetime</code> for the file name."
          ],
          code: `import csv
from datetime import datetime

FIELDNAMES = ["id", "name", "category", "area"]


def export_to_csv(records, filename):
    """Write records to a CSV file. Returns the number of rows written."""
    if not records:
        print("No records to export.")
        return 0
    with open(filename, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDNAMES)
        writer.writeheader()
        writer.writerows(records)
    return len(records)


clean = [
    {"id": 52973, "name": "Leblebi Soup", "category": "Vegetarian", "area": "Tunisian"},
    {"id": 53546, "name": "Black Bean soup", "category": "Starter", "area": "Unknown"},
]
filename = f"soups_{datetime.now().strftime('%Y-%m-%d')}.csv"
count = export_to_csv(clean, filename)
print(f"Wrote {count} rows to {filename}")

with open(filename) as f:
    print(f.read())`,
          ask: "Delete line 14, <code>writer.writeheader()</code>, and run the code. What is missing from the file?",
          answer: "The header row, <code>id,name,category,area</code>, is missing. A spreadsheet would then treat the first recipe as the column names."
        }
      ]
    },
    {
      id: "testing",
      title: "Test your extension",
      slides: [
        {
          title: "Test the data, not the picture",
          points: [
            "Split your extension into two functions. The <strong>data function</strong> prepares the numbers or the clean records. The second function draws the chart or writes the CSV file.",
            "Test the data function with pytest. Check the second function by opening the PNG or CSV file and reading it.",
            "A chart with a wrong count still looks like a good chart. You cannot find the wrong number by looking at the picture.",
            "Add the new tests to <code>test_main.py</code>, next to your Week 10 tests. Write the sample records by hand, so that you can work out the right answer yourself."
          ],
          table: {
            head: ["", "Option A: Visualization", "Option B: Data pipeline"],
            rows: [
              ["Data function to test", "<code>count_by_field(records, field)</code>", "<code>clean_data(meals)</code>"],
              ["What the tests check", "A normal case, an empty list, and one more risk", "One test for each cleaning decision in your README"],
              ["How many tests", "At least three", "At least three, and one for each decision"],
              ["Check by looking", "<code>make_chart()</code>: open the PNG file", "<code>export_to_csv()</code>: open the CSV file"]
            ]
          },
          ask: "A test checks <code>os.path.exists(\"chart.png\")</code>. Why is that test not enough?",
          answer: "It checks only that a file exists. The chart can show the wrong counts, and the test still passes."
        },
        {
          title: "Option A: test the chart data",
          points: [
            "Test three cases: a normal case with values that you can count by hand, an empty list, and one more case that could go wrong with your data.",
            "Here, the third case is a record with no category. Other risks are a tie, or more records than a top 10 chart shows.",
            "In the live editor, lines 33 to 35 call each test. pytest calls the tests for you."
          ],
          code: `def count_by_field(records, field):
    """Count how many records have each value of field. Returns a dictionary."""
    counts = {}
    for record in records:
        value = record.get(field) or "Unknown"
        counts[value] = counts.get(value, 0) + 1
    return counts


SAMPLE_RECORDS = [
    {"name": "Leblebi Soup", "category": "Vegetarian"},
    {"name": "Egg Drop Soup", "category": "Vegetarian"},
    {"name": "Hot and Sour Soup", "category": "Pork"},
    {"name": "Mystery Soup"},
]


def test_counts_each_category():
    counts = count_by_field(SAMPLE_RECORDS, "category")
    assert counts["Vegetarian"] == 2
    assert counts["Pork"] == 1


def test_missing_field_counts_as_unknown():
    counts = count_by_field(SAMPLE_RECORDS, "category")
    assert counts["Unknown"] == 1


def test_empty_list_gives_empty_dict():
    assert count_by_field([], "category") == {}


test_counts_each_category()
test_missing_field_counts_as_unknown()
test_empty_list_gives_empty_dict()
print("All tests passed.")`,
          ask: "Change line 5 to <code>value = record[field]</code> and run the code. Which test fails, and why?",
          answer: "The first test already fails with <code>KeyError: 'category'</code>. \"Mystery Soup\" has no category, and <code>count_by_field()</code> crashes before it can return any counts. The record with the missing field found the bug."
        },
        {
          title: "Option B: one test for each cleaning decision",
          points: [
            "Each cleaning decision is a rule, such as \"skip a recipe with no name\". Write one test for each rule in your <code>## Data Cleaning Decisions</code> section.",
            "Each test passes in a few records that you write by hand, with exactly the problem that the rule handles.",
            "Then your tests and your README describe the same rules. The tests show that the code does what the README says.",
            "In the live editor, lines 46 to 49 call each test."
          ],
          table: {
            head: ["Decision in the README", "Test"],
            rows: [
              ["Skip a recipe with no name.", "<code>test_skips_recipe_without_name</code>"],
              ["Skip a recipe whose id is not a number.", "<code>test_skips_recipe_with_invalid_id</code>"],
              ["Convert the id to an integer.", "<code>test_converts_id_to_int</code>"],
              ["Fill a missing area with \"Unknown\".", "<code>test_fills_missing_area</code>"]
            ]
          },
          code: `def to_int(value):
    """Convert value to an int. Returns None if it cannot be converted."""
    try:
        return int(value)
    except (ValueError, TypeError):
        return None


def clean_data(meals):
    """Return a new list of clean recipes. Skips recipes with no name or no valid id."""
    cleaned = []
    for meal in meals:
        name = (meal.get("strMeal") or "").strip()
        meal_id = to_int(meal.get("idMeal"))
        if not name or meal_id is None:
            continue
        cleaned.append({
            "id": meal_id,
            "name": name,
            "category": meal.get("strCategory") or "Unknown",
            "area": meal.get("strArea") or "Unknown",
        })
    return cleaned


def test_skips_recipe_without_name():
    raw = [{"idMeal": "53487", "strMeal": "  ", "strCategory": "Starter", "strArea": "Thai"}]
    assert clean_data(raw) == []


def test_skips_recipe_with_invalid_id():
    raw = [{"idMeal": "N/A", "strMeal": "Mystery Soup", "strCategory": "Side", "strArea": "Thai"}]
    assert clean_data(raw) == []


def test_converts_id_to_int():
    raw = [{"idMeal": "52973", "strMeal": "Leblebi Soup", "strCategory": "Vegetarian", "strArea": "Tunisian"}]
    assert clean_data(raw)[0]["id"] == 52973


def test_fills_missing_area():
    raw = [{"idMeal": "53546", "strMeal": "Black Bean soup", "strCategory": "Starter", "strArea": None}]
    assert clean_data(raw)[0]["area"] == "Unknown"


test_skips_recipe_without_name()
test_skips_recipe_with_invalid_id()
test_converts_id_to_int()
test_fills_missing_area()
print("All tests passed.")`,
          ask: "On line 21, delete <code>or \"Unknown\"</code> and run the code. Which test fails?",
          answer: "<code>test_fills_missing_area()</code> fails with an <code>AssertionError</code>, because the area is now <code>None</code>. The other three tests still pass, because each test checks only one rule."
        },
        {
          title: "Run all your tests",
          points: [
            "Import the new data function at the top of <code>test_main.py</code>, next to <code>process_data</code>.",
            "Run <code>pytest -q</code>. The report includes your Week 10 tests and your new tests. All of them must pass.",
            "If a Week 10 test fails now, your extension changed something in your Week 10 code. Fix that first.",
            "Option A: keep the <code>matplotlib</code> calls inside <code>make_chart()</code>. pytest imports <code>main.py</code>, so chart code at the top level runs every time you run your tests."
          ],
          run: false,
          code: `from main import process_data, count_by_field

# Your Week 10 tests stay here.

SAMPLE_RECORDS = [
    {"name": "Leblebi Soup", "category": "Vegetarian"},
    {"name": "Egg Drop Soup", "category": "Vegetarian"},
    {"name": "Hot and Sour Soup", "category": "Pork"},
    {"name": "Mystery Soup"},
]


def test_counts_each_category():
    counts = count_by_field(SAMPLE_RECORDS, "category")
    assert counts["Vegetarian"] == 2
    assert counts["Pork"] == 1


def test_missing_field_counts_as_unknown():
    counts = count_by_field(SAMPLE_RECORDS, "category")
    assert counts["Unknown"] == 1


def test_empty_list_gives_empty_dict():
    assert count_by_field([], "category") == {}`,
          output: ".......                                                                  [100%]\n7 passed in 0.41s",
          note: "This project has four Week 10 tests and three Option A tests.",
          ask: "In your video, you show one test and run pytest. Which test would you show if you explained why a recipe with no category counts as \"Unknown\"?",
          answer: "Show <code>test_missing_field_counts_as_unknown()</code>, because it checks that decision. Then run <code>pytest -q</code> to show that it passes."
        }
      ]
    }
  ],

  // ------------------------------------------------------------------
  // PREDICT-THEN-CHECK
  // ------------------------------------------------------------------
  predict: [
    {
      title: "None in a CSV file",
      concept: "How csv writes None",
      code: `import csv

with open("soups.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "area"])
    writer.writeheader()
    writer.writerow({"name": "Black Bean soup", "area": None})

with open("soups.csv") as f:
    print(f.read())`,
      output: "name,area\nBlack Bean soup,",
      explain: [
        "<code>csv.DictWriter</code> writes <code>None</code> as an empty cell. Python does not raise an error.",
        "The row ends with a comma and nothing after it.",
        "An empty cell can mean \"no data\" or a mistake. Fill a clear default, such as <code>\"Unknown\"</code>, and record that decision in your README."
      ]
    },
    {
      title: "A list in a cell",
      concept: "Nested data in a CSV file",
      code: `import csv

with open("soups.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "tags"])
    writer.writeheader()
    writer.writerow({"name": "Split Pea Soup", "tags": ["Soup", "Warm"]})

with open("soups.csv") as f:
    print(f.read())`,
      output: "name,tags\nSplit Pea Soup,\"['Soup', 'Warm']\"",
      explain: [
        "A CSV cell holds text. <code>csv</code> turns the list into the text <code>['Soup', 'Warm']</code>, with the brackets and quotation marks.",
        "The cell contains a comma, so <code>csv</code> puts double quotation marks around the whole cell.",
        "A spreadsheet cannot use this cell easily. Join the list into one string first, for example <code>\"; \".join(tags)</code>, or leave the field out."
      ]
    },
    {
      title: "Text to numbers",
      concept: "What int() accepts",
      code: `def to_int(value):
    try:
        return int(value)
    except (ValueError, TypeError):
        return None


print([to_int(v) for v in ["7", " 12 ", "4.5", "N/A"]])`,
      output: "[7, 12, None, None]",
      explain: [
        "<code>int(\"7\")</code> gives <code>7</code>.",
        "<code>int(\" 12 \")</code> gives <code>12</code>. <code>int()</code> ignores spaces at the start and end of the text.",
        "<code>int(\"4.5\")</code> raises a <code>ValueError</code>, because the text is a decimal number. Use <code>float()</code> for decimals.",
        "<code>int(\"N/A\")</code> also raises a <code>ValueError</code>, so the function returns <code>None</code>."
      ]
    },
    {
      title: "Skip or fill?",
      concept: "Filtering and default values",
      code: `recipes = [
    {"name": "Leblebi Soup", "area": "Tunisian"},
    {"name": "", "area": "Thai"},
    {"name": "Black Bean soup", "area": None},
]
kept = [r for r in recipes if r["name"]]
areas = [r["area"] or "Unknown" for r in kept]
print(len(kept))
print(areas)`,
      output: "2\n['Tunisian', 'Unknown']",
      explain: [
        "Line 6 <strong>skips</strong> records with an empty name, because <code>\"\"</code> is falsy. Two records remain.",
        "Line 7 <strong>fills</strong> a default. <code>None</code> is falsy, so <code>or</code> gives <code>\"Unknown\"</code>.",
        "The Thai recipe is gone, so <code>\"Thai\"</code> does not appear. Skipping a record removes all of its fields."
      ]
    }
  ],

  // ------------------------------------------------------------------
  // ERROR DETECTIVE
  // traceback: real Python 3.12 output (file renamed to main.py)
  // ------------------------------------------------------------------
  errorDetective: [
    {
      title: "A key the header does not know",
      code: `import csv

recipes = [
    {"id": 52973, "name": "Leblebi Soup", "area": "Tunisian"},
    {"id": 53546, "name": "Black Bean soup", "Area": "Unknown"},
]

with open("soups.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["id", "name", "area"])
    writer.writeheader()
    writer.writerows(recipes)`,
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 11, in <module>\n    writer.writerows(recipes)\nValueError: dict contains fields not in fieldnames: 'Area'",
      where: 11,
      what: "ValueError",
      why: "The second dictionary has the key <code>\"Area\"</code> with a capital A. <code>fieldnames</code> has <code>\"area\"</code>, so <code>DictWriter</code> does not know where to put <code>\"Area\"</code>.",
      fix: `import csv

recipes = [
    {"id": 52973, "name": "Leblebi Soup", "area": "Tunisian"},
    {"id": 53546, "name": "Black Bean soup", "area": "Unknown"},
]

with open("soups.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["id", "name", "area"])
    writer.writeheader()
    writer.writerows(recipes)`,
      takeaway: "Every cleaned dictionary must have the same keys, spelled the same way as <code>fieldnames</code>. Build all of them in one place, in your cleaning function."
    },
    {
      title: "int() and None",
      code: `def to_int(value):
    try:
        return int(value)
    except ValueError:
        return 0


print(to_int("52973"))
print(to_int(None))`,
      traceback: "52973\nTraceback (most recent call last):\n  File \"main.py\", line 9, in <module>\n    print(to_int(None))\n          ^^^^^^^^^^^^\n  File \"main.py\", line 3, in to_int\n    return int(value)\n           ^^^^^^^^^^\nTypeError: int() argument must be a string, a bytes-like object or a real number, not 'NoneType'",
      where: 3,
      what: "TypeError",
      why: "<code>int(None)</code> raises a <code>TypeError</code>, not a <code>ValueError</code>. The <code>except</code> line catches only <code>ValueError</code>, so the error is not caught.",
      fix: `def to_int(value):
    try:
        return int(value)
    except (ValueError, TypeError):
        return 0


print(to_int("52973"))
print(to_int(None))`,
      takeaway: "API values can be text, a number, or <code>None</code>. Catch both <code>ValueError</code> and <code>TypeError</code> when you convert them."
    },
    {
      title: "Nothing to export",
      code: `import csv


def export_to_csv(records, filename):
    fieldnames = list(records[0].keys())
    with open(filename, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(records)


export_to_csv([], "soups.csv")`,
      traceback: "Traceback (most recent call last):\n  File \"main.py\", line 12, in <module>\n    export_to_csv([], \"soups.csv\")\n  File \"main.py\", line 5, in export_to_csv\n    fieldnames = list(records[0].keys())\n                      ~~~~~~~^^^\nIndexError: list index out of range",
      where: 5,
      what: "IndexError",
      why: "The list is empty, so <code>records[0]</code> does not exist. This happens when a search matches nothing, or when the cleaning function skips every record.",
      fix: `import csv


def export_to_csv(records, filename):
    if not records:
        print("No records to export.")
        return
    fieldnames = list(records[0].keys())
    with open(filename, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(records)


export_to_csv([], "soups.csv")`,
      takeaway: "Check for an empty list before you use <code>[0]</code>. A fixed list of field names, such as <code>FIELDNAMES = [\"id\", \"name\", \"area\"]</code>, also avoids this problem."
    },
    {
      title: "The missing header",
      silent: true,
      code: `import csv

recipes = [
    {"id": 52973, "name": "Leblebi Soup", "area": "Tunisian"},
    {"id": 53546, "name": "Black Bean soup", "area": "Unknown"},
]

with open("soups.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["id", "name", "area"])
    writer.writerows(recipes)

with open("soups.csv") as f:
    print(f.read())`,
      traceback: "52973,Leblebi Soup,Tunisian\n53546,Black Bean soup,Unknown",
      expected: "The first line of the file should be the header row: id,name,area",
      where: 9,
      what: "No error, but the file is wrong",
      why: "<code>DictWriter</code> writes the header row only when you call <code>writer.writeheader()</code>. This code never calls it.",
      fix: `import csv

recipes = [
    {"id": 52973, "name": "Leblebi Soup", "area": "Tunisian"},
    {"id": 53546, "name": "Black Bean soup", "area": "Unknown"},
]

with open("soups.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["id", "name", "area"])
    writer.writeheader()
    writer.writerows(recipes)

with open("soups.csv") as f:
    print(f.read())`,
      takeaway: "Open your CSV file and read it after every export. A spreadsheet treats the first row as the column names, so a missing header changes how the data is read."
    }
  ],

  // ------------------------------------------------------------------
  // AI CODE REVIEW
  // ------------------------------------------------------------------
  aiReview: [
    {
      title: "The chart",
      section: "Option A: Visualization",
      request: "Make a bar chart of my soup data with matplotlib.",
      requirements: [
        "The chart answers a specific question about your data",
        "The chart is built from your processed data, in a function with parameters",
        "It has axis labels, a descriptive title, and readable tick labels",
        "It is saved as a PNG file"
      ],
      run: false,
      code: `import matplotlib.pyplot as plt

categories = ["Vegetarian", "Starter", "Seafood", "Side", "Pork", "Chicken", "Beef", "Lamb"]
counts = [8, 4, 4, 3, 2, 2, 1, 1]

plt.bar(categories, counts)
plt.title("Soup Data")
plt.show()
plt.savefig("chart.png")
print("Chart saved!")`,
      sampleOutput: "Chart saved!",
      issues: [
        {
          lines: [3, 4],
          title: "The data is typed in, and there is no function",
          detail: "The AI copied the numbers into the code. If your API returns different data, the chart does not change. Count the records in a function, and pass the counts to a chart function with parameters."
        },
        {
          lines: [6, 7],
          title: "The labels and title are missing or too general",
          detail: "There are no axis labels. \"Soup Data\" does not state a question. A title such as \"Which Categories Have the Most Soup Recipes?\" tells the reader what to look for."
        },
        {
          lines: [8, 9],
          title: "plt.show() runs before plt.savefig()",
          detail: "When you close the chart window, <code>plt.show()</code> clears the chart. Then <code>plt.savefig()</code> can save a blank image, even though the program prints \"Chart saved!\"."
        }
      ],
      strengths: [
        "A bar chart is a good choice for comparing counts across categories.",
        "It saves the chart with a <code>.png</code> file name."
      ],
      followUp: "The program printed \"Chart saved!\". How would you check that the PNG file really contains the chart?"
    },
    {
      title: "The CSV export",
      section: "Option B: Data pipeline",
      request: "Write Python that saves my soup recipes to a CSV file.",
      requirements: [
        "Cleans the data in its own function: missing values, types, and invalid records",
        "Exports with <code>csv.DictWriter</code>, with a header row and the same columns in every row",
        "Does not crash when there is nothing to export",
        "Uses at least one standard library module besides <code>csv</code>"
      ],
      code: `import csv

meals = [
    {"idMeal": "52973", "strMeal": "Leblebi Soup", "strArea": "Tunisian", "strTags": "Soup"},
    {"idMeal": "53546", "strMeal": "Black Bean soup", "strArea": None, "strTags": None},
    {"idMeal": "52925", "strMeal": "Split Pea Soup", "strArea": "Canadian", "strTags": "Soup,Warm"},
]


def save_csv(meals):
    with open("soups.csv", "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=meals[0].keys())
        writer.writerows(meals)
    print("Saved", len(meals), "recipes to soups.csv")


save_csv(meals)`,
      sampleOutput: "Saved 3 recipes to soups.csv",
      issues: [
        {
          lines: [13],
          title: "The file has no header row",
          detail: "The code never calls <code>writer.writeheader()</code>. Open <code>soups.csv</code> in the editor: the first row is a recipe, not the column names."
        },
        {
          lines: [3, 4, 5, 6, 7, 13],
          title: "The data is not cleaned",
          detail: "It writes the raw API records. <code>None</code> becomes an empty cell, the id stays text, and the columns keep API names such as <code>strMeal</code>. Write a cleaning function that returns new, clean dictionaries."
        },
        {
          lines: [12],
          title: "It crashes when the list is empty",
          detail: "If a search matches nothing, <code>meals[0]</code> raises an <code>IndexError</code>. Check for an empty list first, or use a fixed list of field names."
        },
        {
          lines: [1],
          title: "No standard library module besides csv",
          detail: "Both tracks need one more module, such as <code>datetime</code> for a dated file name or <code>os</code> for file paths."
        }
      ],
      strengths: [
        "It uses <code>csv.DictWriter</code>, as the assignment requires.",
        "It opens the file with <code>newline=\"\"</code>.",
        "The export is in a function with a parameter."
      ],
      followUp: "The program ran and printed a message. Which problems can you see only when you open the CSV file?"
    },
    {
      title: "The test that checks the picture",
      section: "Testing (Option A)",
      request: "Write pytest tests for my chart code. My functions are count_by_field() and make_chart().",
      requirements: [
        "At least three tests for the function that prepares the chart data, not for the drawing function",
        "A normal case with values that you can count by hand",
        "An empty list, and one more case that could go wrong, such as a missing field",
        "No test calls the API"
      ],
      run: false,
      code: `import os
from main import count_by_field, make_chart

RECORDS = [
    {"name": "Leblebi Soup", "category": "Vegetarian"},
    {"name": "Egg Drop Soup", "category": "Vegetarian"},
    {"name": "Hot and Sour Soup", "category": "Pork"},
]


def test_chart_is_saved():
    counts = count_by_field(RECORDS, "category")
    make_chart(counts, "test_chart.png")
    assert os.path.exists("test_chart.png")


def test_counts_is_a_dict():
    counts = count_by_field(RECORDS, "category")
    assert isinstance(counts, dict)`,
      sampleOutput: "..                                                                       [100%]\n2 passed in 0.38s",
      issues: [
        {
          lines: [11, 12, 13, 14],
          title: "It tests the PNG file instead of the numbers",
          detail: "This test passes when a file exists, even if every bar is wrong. It also writes a new PNG file each time you run pytest. Check the PNG file by opening it, and test the counts instead."
        },
        {
          lines: [17, 18, 19],
          title: "It checks only the type",
          detail: "Any dictionary passes, even an empty one. Check the values that you can count by hand: <code>assert counts == {\"Vegetarian\": 2, \"Pork\": 1}</code>."
        },
        {
          lines: [4, 5, 6, 7, 8],
          title: "The empty list and the risky case are missing",
          detail: "Every sample record is complete. Add a test with <code>[]</code>, and add a record with no <code>\"category\"</code> key. Then check what your function does with each one."
        }
      ],
      strengths: [
        "The sample records are written by hand, so the expected counts are easy to work out.",
        "No test calls the API.",
        "It imports the functions from <code>main.py</code> instead of copying them."
      ],
      followUp: "Both tests passed. If <code>count_by_field()</code> counted every category twice, would either test fail? Which assert would you write first?"
    },
    {
      title: "Decisions without tests",
      section: "Testing (Option B)",
      request: "My README says: skip recipes with no name, skip recipes whose id is not a number, and fill a missing area with \"Unknown\". Write pytest tests for clean_data().",
      requirements: [
        "At least one test for each cleaning decision in the README",
        "At least three tests in total",
        "Each test passes in records with exactly the problem that the decision handles"
      ],
      run: false,
      code: `from main import clean_data


def test_clean_recipe_is_kept():
    raw = [{"idMeal": "52973", "strMeal": "Leblebi Soup", "strCategory": "Vegetarian", "strArea": "Tunisian"}]
    assert clean_data(raw) == [{"id": 52973, "name": "Leblebi Soup", "category": "Vegetarian", "area": "Tunisian"}]


def test_skips_recipe_without_name():
    raw = [{"idMeal": "53487", "strMeal": "", "strCategory": "Starter", "strArea": None}]
    assert clean_data(raw) == []


def test_returns_a_list():
    assert isinstance(clean_data([]), list)`,
      sampleOutput: "...                                                                      [100%]\n3 passed in 0.00s",
      issues: [
        {
          lines: [1],
          title: "The invalid id decision has no test",
          detail: "The README says that a recipe with an id such as <code>\"N/A\"</code> is skipped, but no test checks it. Add a record with <code>\"idMeal\": \"N/A\"</code> and check that <code>clean_data()</code> returns <code>[]</code>."
        },
        {
          lines: [9, 10, 11],
          title: "The fill decision has no test",
          detail: "This record has <code>\"strArea\": None</code>, but the record is skipped because it has no name. The test never checks the <code>\"Unknown\"</code> default. Use a record with a name and a <code>None</code> area, and check the area."
        },
        {
          lines: [14, 15],
          title: "It checks only the type",
          detail: "Any list passes. Check the value: <code>assert clean_data([]) == []</code>."
        }
      ],
      strengths: [
        "The first test checks every field of one clean record.",
        "Each record is written by hand, and no test calls the API."
      ],
      followUp: "Compare the README with the tests. Which decision has a test, and which decisions do not?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "Does your Week 10 program still run from start to finish, and do your Week 10 tests pass? Fix that before you work on the extension.", tag: "Week 10" },
      { q: "Did you install matplotlib with your virtual environment active, and did you update <code>requirements.txt</code>?", tag: "ModuleNotFoundError" },
      { q: "Is your PNG file blank? Call <code>plt.savefig()</code> before <code>plt.show()</code>.", tag: "Option A" },
      { q: "Does the chart have a title that states the question, and labels on both axes? Do long labels overlap? Add <code>plt.xticks(rotation=45, ha=\"right\")</code> and <code>plt.tight_layout()</code>.", tag: "Option A" },
      { q: "Does <code>int()</code> or <code>float()</code> receive <code>None</code>, <code>\"\"</code>, or <code>\"N/A\"</code>? Use <code>try/except (ValueError, TypeError)</code>.", tag: "TypeError" },
      { q: "Do all cleaned dictionaries have the same keys, spelled the same way as <code>fieldnames</code>?", tag: "DictWriter ValueError" },
      { q: "Did you call <code>writer.writeheader()</code> before <code>writer.writerows()</code>? Open the CSV file and check the first row.", tag: "Option B" },
      { q: "Does a cell contain a list or a dictionary? Turn it into text or a number first, or leave the field out.", tag: "Option B" },
      { q: "Does your test check the PNG or CSV file? Test the function that produces the numbers or the clean records instead.", tag: "Testing" },
      { q: "Does each decision in your <code>## Data Cleaning Decisions</code> section have its own test?", tag: "Option B tests" },
      { q: "Does pytest draw or save a chart when it runs? Move the <code>matplotlib</code> calls from the top level into <code>make_chart()</code>.", tag: "Option A tests" },
      { q: "Did you import <strong>and use</strong> a standard library module besides <code>csv</code>, such as <code>datetime</code> or <code>os</code>?", tag: "Both tracks" }
    ],
    submitChecklist: [
      "Your project is in your python-intro-final-project repository, and your Week 10 program still runs from main.py from start to finish.",
      "The extension code is in its own functions with parameters and return values.",
      "You import and use at least one standard library module besides csv.",
      "test_main.py keeps your Week 10 tests and adds at least three tests for your extension's data function. No test calls the API, and pytest reports that all tests pass.",
      "Option A: the tests check the chart data for a normal case, an empty list, and one more risk.",
      "Option A: the chart answers a question and has a descriptive title, both axis labels, and readable tick labels. The PNG file is committed, and requirements.txt lists matplotlib.",
      "Option B: each decision in ## Data Cleaning Decisions has a test.",
      "Option B: the cleaning function handles missing values, types, and invalid records, csv.DictWriter writes a header row, and a sample CSV file is committed.",
      "README.md has your extension track, the Visualization or Data Cleaning Decisions section (3 to 5 sentences), and your video link.",
      "The pull request description says which option you chose and what it adds, and it has your video link. The video shows the test for the decision that you explain.",
      "Your commits show progress across both weeks, and you did not squash your Week 10 commits.",
      "You submitted the link to your repository, not a pull request link."
    ]
  }
});

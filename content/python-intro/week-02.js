/*
  Python Intro — Week 2: CLI and Professional Environment
  -------------------------------------------------------
  Everything students see during this week's sessions lives in this file.
  MAINTAINING.md and week-01.js explain the fields and the rules.

  Rules for writing content (MAINTAINING.md has more detail):
  - Follow WRITING_STYLE.md. Most students are adults, and many are English
    language learners: use complete sentences, literal language, and full
    verb forms ("do not", not "don't") in explanations.
  - Only use Python that students have been taught by THIS week.
  - Run every snippet in real Python and paste the real output or traceback.
  - Write to students ("you"), because mentors share this screen.
  - Do not reuse the lesson's own examples. Students should apply ideas to new code.

  Terminal and Git output (lang: "bash") was recorded from real commands on
  macOS (zsh, Git 2.50, Python 3.12) in a scratch folder, with the paths
  changed to /Users/student and the remote changed to
  github.com:your-username/python-intro-homework.git. Commit hashes are
  real for that run, but every student's hashes will be different.
  The ssh -T message is GitHub's standard reply, copied from the lesson.
  The mkdir, git push, and git clone errors were recorded on macOS (zsh,
  Git 2.50.1) in a scratch folder.

  Taught by the end of Week 2: everything from Week 1, plus the terminal
  (pwd, ls, ls -a, ls -la, cd, cd .., cd ~, mkdir, mkdir -p, touch),
  absolute and relative paths, tab completion, running a script with
  python file.py, standard output, local Python and pip version checks,
  virtual environments (python -m venv .venv, source ... activate),
  VS Code (Python extension, Select Interpreter, built-in terminal, saving),
  git --version, git config --global, SSH keys (ssh -T), fork, clone,
  git add / commit / push, git checkout -b, git status, git log --oneline,
  and pull requests on a fork. Students also read git status output before
  and after git add . (Warmup 3), without the Week 3 terms.
  NOT taught yet: if/else, loops, lists (beyond split), len(), indexing,
  round(), try/except, .gitignore, merge conflicts, git branch details
  (Week 3 explains branches, staging, and the full workflow).

  Read First (graded, read_first.txt): students run python not_a_real_file.py,
  pyhton --version, and cd week-9000, then explain each message, say which
  program reported it (Python or the terminal), and give two reasons the first
  error can happen for a file that exists. Warmup 4 fixes a tip calculator with
  int("40.50"). Never reuse those commands or that bug here.
  Lesson 2.4 now teaches "Who reported the error?" (the first word of the message
  names the program), with gti status and ls homework_files. The slide of the same
  name below teaches the idea with different commands (clera, cat notes.txt, and a
  Python traceback), so Read First stays practice of a taught idea.
*/
CTD.registerWeek({
  course: "python-intro",
  week: 2,
  title: "CLI and Professional Environment",
  environment: "VS Code and the terminal",

  objectives: [
    "Install Python and VS Code and check that both work",
    "Move around your folders with terminal commands (pwd, ls, cd, mkdir)",
    "Run a Python script from the terminal",
    "Read a terminal error message and explain what went wrong",
    "Set up Git with your name and email, and explain the difference between Git and GitHub",
    "Fork and clone the homework repository, and open a pull request on your own fork"
  ],

  beforeNextSession: [
    "Fork the homework repository, clone your fork, and push hello.py to test your setup.",
    "Create an assignment-2 branch, and work in a week-2/assignment-2/ folder.",
    "Start with the Read First task. Write your answers in read_first.txt in your assignment-2 folder.",
    "Finish the four warmups and the temperature converter (mini_project.py).",
    "Push your branch and open a pull request into main on your own fork.",
    "Record your 3 to 5 minute video reflection.",
    "Submit both links (the pull request and the video) in CTD Learns.",
    "If you are stuck, post your command and the full error message in your class discussion channel on Slack."
  ],

  // ------------------------------------------------------------------
  // SUGGESTED PLANS (60 minutes, in 5-minute steps). Block ids: checkin, teach-<section id>,
  // predict, errorDetective, aiReview, bugClinic, wrapup.
  // early = Wed/Thu, mid = Fri–Sun, late = Mon/Tue
  // ------------------------------------------------------------------
  plans: {
    early: [
      ["checkin", 5], ["teach-terminal", 10], ["predict", 10], ["teach-setup", 10],
      ["teach-running", 10], ["errorDetective", 10], ["wrapup", 5]
    ],
    mid: [
      ["checkin", 5], ["teach-github", 10], ["teach-submit", 10],
      ["aiReview", 15], ["bugClinic", 15], ["wrapup", 5]
    ],
    late: [
      ["checkin", 5], ["teach-submit", 10], ["bugClinic", 35], ["wrapup", 10]
    ]
  },

  // ------------------------------------------------------------------
  // TEACH: concept slides. Each section can be its own block in the plan.
  // terminal = practice terminal (home folder tree), lang: "bash" = fixed block
  // ------------------------------------------------------------------
  slides: [
    {
      id: "terminal",
      title: "Moving around in the terminal",
      slides: [
        {
          title: "What is the terminal?",
          points: [
            "The <strong>terminal</strong> is a program where you type commands instead of clicking. It is also called the <strong>command line</strong> or the <strong>shell</strong>.",
            "The <strong>prompt</strong> shows the folder you are in. You type your command after the <code>$</code> and press Enter.",
            "<code>pwd</code> means <strong>print working directory</strong>. It shows the full path of the folder you are in now.",
            "A <strong>directory</strong> is another word for a folder. Your <strong>home folder</strong> has the short name <code>~</code>."
          ],
          terminal: {
            cwd: "~",
            tree: {
              ".zshrc": "# Settings for the terminal\n",
              "Documents": { "resume.txt": "Maya Ortiz\nPython student\n" },
              "Downloads": { "vscode-installer.zip": "" },
              "python_class": {
                "working": { "practice.py": 'print("Practice makes progress.")\n' },
                "python-intro-homework": { "README.md": "# Python Intro Homework\n", "hello.py": 'print("Hello, my name is Maya Ortiz")\n' }
              }
            }
          },
          ask: "Type <code>pwd</code> and press Enter. What does the terminal show?",
          answer: "It shows <code>/Users/student</code>. This is your home folder, so the prompt shows it as <code>~</code>."
        },
        {
          title: "List files with ls",
          points: [
            "<code>ls</code> lists the files and folders in the folder you are in.",
            "In this practice terminal, folder names end with <code>/</code>. A real terminal may show folders in a different color instead.",
            "<code>ls -a</code> lists <strong>all</strong> files, including <strong>hidden files</strong>. A hidden file's name starts with a dot, such as <code>.venv</code>.",
            "<code>ls -la</code> lists all files with more detail, one file on each line."
          ],
          terminal: {
            cwd: "~",
            tree: {
              ".zshrc": "# Settings for the terminal\n",
              "Documents": { "resume.txt": "Maya Ortiz\nPython student\n" },
              "Downloads": { "vscode-installer.zip": "" },
              "python_class": {
                "working": { "practice.py": 'print("Practice makes progress.")\n' },
                "python-intro-homework": { "README.md": "# Python Intro Homework\n", "hello.py": 'print("Hello, my name is Maya Ortiz")\n' }
              }
            }
          },
          ask: "Type <code>ls</code>, and then type <code>ls -a</code>. Which file appears only with <code>-a</code>?",
          answer: "<code>.zshrc</code> appears only with <code>-a</code>, because its name starts with a dot. You also see <code>.</code> (this folder) and <code>..</code> (the folder above)."
        },
        {
          title: "Move between folders with cd",
          points: [
            "<code>cd</code> means <strong>change directory</strong>. <code>cd python_class</code> moves you into the <code>python_class</code> folder.",
            "<code>cd ..</code> moves you up one level, to the parent folder.",
            "<code>cd ~</code> takes you back to your home folder from anywhere.",
            "Press <kbd>Tab</kbd> after the first few letters of a name. The terminal completes the name for you and prevents typing mistakes."
          ],
          terminal: {
            cwd: "~",
            tree: {
              "Documents": { "resume.txt": "Maya Ortiz\nPython student\n" },
              "Downloads": { "vscode-installer.zip": "" },
              "python_class": {
                "working": { "practice.py": 'print("Practice makes progress.")\n' },
                "python-intro-homework": { "README.md": "# Python Intro Homework\n", "hello.py": 'print("Hello, my name is Maya Ortiz")\n' }
              }
            }
          },
          ask: "Start in your home folder. Go into the <code>working</code> folder, and then go up to <code>python_class</code>. Which commands do you use? Check with <code>pwd</code>.",
          answer: "Type <code>cd python_class/working</code>, and then <code>cd ..</code>. Now <code>pwd</code> shows <code>/Users/student/python_class</code>."
        },
        {
          title: "Absolute and relative paths",
          points: [
            "An <strong>absolute path</strong> starts with <code>/</code> and gives the full location. It works from any folder.",
            "A <strong>relative path</strong> starts from the folder you are in now. It works only if the next folder is inside your current folder."
          ],
          table: {
            head: ["Symbol", "Meaning", "Example"],
            rows: [
              ["<code>/</code> at the start", "Start from the top of the computer", "<code>cd /Users/student/Downloads</code>"],
              ["<code>.</code>", "The current folder", "<code>ls .</code>"],
              ["<code>..</code>", "The parent folder, one level up", "<code>cd ..</code>"],
              ["<code>~</code>", "Your home folder", "<code>cd ~/python_class</code>"]
            ]
          },
          terminal: {
            cwd: "~/Documents",
            tree: {
              "Documents": { "resume.txt": "Maya Ortiz\nPython student\n" },
              "Downloads": { "vscode-installer.zip": "" },
              "python_class": {
                "working": { "practice.py": 'print("Practice makes progress.")\n' },
                "python-intro-homework": { "README.md": "# Python Intro Homework\n", "hello.py": 'print("Hello, my name is Maya Ortiz")\n' }
              }
            }
          },
          ask: "You are in <code>Documents</code>. Type <code>cd python_class</code>. Why does it fail? Which command works from any folder?",
          answer: "<code>python_class</code> is inside your home folder, and it is not inside <code>Documents</code>. The absolute path <code>cd /Users/student/python_class</code> works from any folder, and so does <code>cd ~/python_class</code>."
        },
        {
          title: "Create folders and files",
          points: [
            "<code>mkdir week-4</code> <strong>makes a directory</strong> (a folder) inside the folder you are in.",
            "<code>mkdir -p</code> creates folders inside folders in one step. It also creates any parent folder that does not exist yet.",
            "<code>touch notes.py</code> creates a new, empty file.",
            "Create a folder before you use <code>cd</code> to move into it."
          ],
          terminal: {
            cwd: "~/python_class/python-intro-homework",
            tree: {
              "Documents": {},
              "Downloads": {},
              "python_class": {
                "working": { "practice.py": 'print("Practice makes progress.")\n' },
                "python-intro-homework": { "README.md": "# Python Intro Homework\n", "hello.py": 'print("Hello, my name is Maya Ortiz")\n' }
              }
            }
          },
          ask: "Type <code>mkdir -p week-2/assignment-2</code>, and then <code>touch week-2/assignment-2/warmup1.py</code>. Look at the folder tree. Where is the new file?",
          answer: "<code>warmup1.py</code> is inside <code>assignment-2</code>, which is inside <code>week-2</code>. The <code>-p</code> option created both folders with one command."
        }
      ]
    },
    {
      id: "setup",
      title: "Your local Python setup",
      slides: [
        {
          title: "Check your installation",
          points: [
            "Each tool has a <code>--version</code> option. If you see a version number, the tool is installed.",
            "On a Mac or on Linux, type <code>python3</code> and <code>pip3</code>. On Windows, type <code>python</code> and <code>pip</code> in Git Bash.",
            "<strong>pip</strong> is the tool that installs extra Python packages. It is included with Python."
          ],
          lang: "bash",
          code: "python3 --version\npip3 --version\ngit --version",
          output: "Python 3.12.0\npip 23.2.1 from /Library/Frameworks/Python.framework/Versions/3.12/lib/python3.12/site-packages/pip (python 3.12)\ngit version 2.50.1 (Apple Git-155)",
          note: "This example computer has Python 3.12. For this class, install the newest version from python.org. Your numbers and paths will be different.",
          ask: "On your computer, <code>python3 --version</code> shows a version number, but <code>python --version</code> does not. Is Python installed?",
          answer: "Yes. On this computer, Python 3 is installed with the name <code>python3</code>. After you activate a virtual environment, <code>python</code> also works."
        },
        {
          title: "Virtual environments",
          points: [
            "A <strong>virtual environment</strong> is a folder with its own copy of Python and its own packages. It keeps the packages for one project separate from other projects.",
            "<code>python3 -m venv .venv</code> creates a virtual environment in a hidden folder named <code>.venv</code>.",
            "<code>source .venv/bin/activate</code> activates it. On Windows, type <code>source .venv/Scripts/activate</code>.",
            "When it is active, your prompt starts with <code>(.venv)</code>, and <code>python</code> always means Python 3."
          ],
          lang: "bash",
          code: "cd ~/python_class/working\npython3 -m venv .venv\nsource .venv/bin/activate\npython --version",
          output: "Python 3.12.0",
          ask: "Tomorrow you open a new terminal window. Is your virtual environment still active?",
          answer: "No. A virtual environment stays active only in the terminal where you activated it. Run the <code>source</code> command again, or let VS Code activate it for you."
        },
        {
          title: "Set up VS Code",
          steps: [
            "Install the <strong>Python</strong> extension by Microsoft from the Extensions panel.",
            "Open your folder in VS Code. From the terminal, type <code>code .</code> (the dot means \"this folder\").",
            "Open the Command Palette (<kbd>Ctrl+Shift+P</kbd>, or <kbd>Cmd+Shift+P</kbd> on a Mac). Type <strong>Python: Select Interpreter</strong>, and choose the one with <code>.venv</code> in its path.",
            "Open the built-in terminal with <strong>Terminal → New Terminal</strong>.",
            "Save your file with <kbd>Ctrl+S</kbd> (or <kbd>Cmd+S</kbd>) every time before you run it."
          ],
          note: "VS Code is an IDE (Integrated Development Environment). It combines an editor, a terminal, and a file list in one program.",
          ask: "How can you tell that the VS Code terminal uses your virtual environment?",
          answer: "The prompt starts with <code>(.venv)</code>."
        }
      ]
    },
    {
      id: "running",
      title: "Running scripts from the terminal",
      slides: [
        {
          title: "Run a file with python",
          steps: [
            "Use <code>cd</code> to go to the folder that contains your <code>.py</code> file.",
            "Type <code>python</code>, a space, and the file name. For example: <code>python practice.py</code>.",
            "Press Enter. Everything your code prints appears in the terminal. This text is called <strong>standard output</strong>."
          ],
          note: "Without an active virtual environment on a Mac, type python3 instead of python.",
          terminal: {
            cwd: "~",
            tree: {
              "Documents": {},
              "Downloads": {},
              "python_class": {
                "working": { "practice.py": 'goal = 3\ndone = 1\nprint("Practice makes progress.")\nprint(f"You finished {done} of {goal} exercises.")\n' },
                "python-intro-homework": { "README.md": "# Python Intro Homework\n", "hello.py": 'print("Hello, my name is Maya Ortiz")\n' }
              }
            }
          },
          ask: "Go to the <code>working</code> folder and run <code>practice.py</code>. What appears? Then type <code>cat practice.py</code> to see the code.",
          answer: "Two lines appear: \"Practice makes progress.\" and \"You finished 1 of 3 exercises.\" These are the two <code>print()</code> calls in the file."
        },
        {
          title: "Python looks in the current folder",
          points: [
            "<code>python practice.py</code> looks for <code>practice.py</code> in the folder you are in now.",
            "If the file is in a different folder, the command does not run your code.",
            "Before you run a file, use <code>pwd</code> and <code>ls</code> to check where you are and what is there."
          ],
          terminal: {
            cwd: "~",
            tree: {
              "Documents": {},
              "Downloads": {},
              "python_class": {
                "working": { "practice.py": 'goal = 3\ndone = 1\nprint("Practice makes progress.")\nprint(f"You finished {done} of {goal} exercises.")\n' },
                "python-intro-homework": { "README.md": "# Python Intro Homework\n", "hello.py": 'print("Hello, my name is Maya Ortiz")\n' }
              }
            }
          },
          ask: "You are in your home folder. Find <code>hello.py</code> with <code>ls</code> and <code>cd</code>, and then run it. Which commands did you use?",
          answer: "Type <code>cd python_class/python-intro-homework</code>, check with <code>ls</code> that <code>hello.py</code> is there, and then run <code>python hello.py</code>."
        },
        {
          title: "A program without print() shows nothing",
          points: [
            "The terminal shows only what your program prints.",
            "If a script has no <code>print()</code>, the terminal shows nothing. The program still ran, and no error happened."
          ],
          code: 'price = 4.25\nquantity = 6\ntotal = price * quantity',
          ask: "Run the code. Nothing appears. Did it work? What can you add to see the total?",
          answer: "Yes, it worked. Python calculated <code>total</code>, but the code never prints it. Add <code>print(total)</code> as line 4, and the output is <code>25.5</code>."
        },
        {
          title: "Errors in the terminal",
          points: [
            "Errors in the terminal look the same as the errors you read in Week 1. Read them from the bottom up.",
            "Lines above the error still run, so you may see some output before the error message.",
            "In your terminal, the <code>File</code> line shows the full path to your file. In this editor, the file is named <code>main.py</code>."
          ],
          code: 'print("Loading your profile...")\ncity = "Raleigh"\nprint(f"City: {cty}")',
          ask: "Run the code. Which line ran before the error? Which line has the problem?",
          answer: "Line 1 ran and printed \"Loading your profile...\". Line 3 has a <code>NameError</code>, because <code>cty</code> is misspelled. Python suggests <code>city</code>, and here the suggestion is correct."
        },
        {
          title: "Who reported the error?",
          points: [
            "Before you fix an error, find out which program reported it. The first word of the message usually tells you.",
            "<strong>The terminal (shell)</strong> reports a command it cannot run. Its messages start with <code>zsh:</code> on a Mac, or <code>bash:</code> in Git Bash. Check what you typed.",
            "<strong>Another program</strong>, such as <code>cat</code> or <code>ls</code>, starts its message with its own name. Check the file or folder name, and the folder you are in.",
            "<strong>Python</strong> prints a <code>Traceback</code> that names your file and a line number. Check your code."
          ],
          terminal: {
            cwd: "~/python_class/working",
            tree: {
              "Documents": {},
              "python_class": {
                "working": { "report.py": 'print("Building the report...")\nhours = 6\nprint(f"Hours: {hour}")\n' }
              }
            }
          },
          ask: "Type <code>clera</code>, then <code>cat notes.txt</code>, then <code>python report.py</code>. Which program reported each error, and how can you tell?",
          answer: "The shell reported <code>clera</code>: the message starts with <code>zsh:</code>, because no program has that name (the command is <code>clear</code>). The <code>cat</code> program reported the missing file: its message starts with <code>cat:</code>. Python reported the last error: it printed a <code>Traceback</code> with the file name, line 3, and a <code>NameError</code>."
        },
        {
          title: "Edit, save, run, repeat",
          steps: [
            "Write or change your code in VS Code.",
            "<strong>Save the file</strong> with <kbd>Ctrl+S</kbd> (or <kbd>Cmd+S</kbd> on a Mac).",
            "Run it in the terminal: <code>python filename.py</code>.",
            "Read the output or the error message.",
            "Fix one thing, and repeat."
          ],
          note: "In VS Code, a white dot on the file's tab means the file has changes that are not saved.",
          ask: "You fixed a bug, but the terminal shows the same error again. What should you check first?",
          answer: "Check that you saved the file. The terminal runs the version that is saved on your computer, and it does not see unsaved changes in VS Code."
        }
      ]
    },
    {
      id: "github",
      title: "Git, GitHub, and your fork",
      slides: [
        {
          title: "Tell Git who you are",
          points: [
            "<strong>Git</strong> is the tool on your computer that tracks changes to your files. <strong>GitHub</strong> is a website that stores copies of Git repositories online.",
            "Git labels every commit with your name and email. Set them once, and Git uses them in every project on your computer.",
            "Use the same email address as your GitHub account, so GitHub can connect your commits to you.",
            "To check a setting, type the command without a value."
          ],
          lang: "bash",
          code: 'git config --global user.name "Maya Ortiz"\ngit config --global user.email "maya.ortiz@example.com"\ngit config --global user.name\ngit config --global user.email',
          output: "Maya Ortiz\nmaya.ortiz@example.com",
          ask: "Which two lines printed the output? Why did the first two lines print nothing?",
          answer: "Lines 3 and 4 printed the output, because they ask Git for the saved values. Lines 1 and 2 save the values, and Git prints nothing when a command succeeds."
        },
        {
          title: "Connect to GitHub with SSH",
          points: [
            "An <strong>SSH key</strong> is a pair of files that proves who you are. GitHub checks your key, so you do not type a password every time you push.",
            "Follow The Odin Project guide to create your key and add it to GitHub.",
            "Then test the connection. Type the command below exactly as it is shown."
          ],
          lang: "bash",
          code: "ssh -T git@github.com",
          output: "Hi your-username! You've successfully authenticated, but GitHub does not provide shell access.",
          ask: "Your terminal shows <code>Permission denied (publickey)</code>. What should you do?",
          answer: "Stop and ask a mentor before you continue. Cloning and pushing need this connection to work."
        },
        {
          title: "Fork, then clone",
          points: [
            "Code the Dream owns the shared <code>python-intro-homework</code> repository. You cannot push to it.",
            "A <strong>fork</strong> is your own copy of the repository on GitHub, under your username. You can push to your fork.",
            "A <strong>clone</strong> is a copy of a GitHub repository on your computer. Git remembers where it came from."
          ],
          table: {
            head: ["Step", "Where the copy goes", "How"],
            rows: [
              ["1. Fork", "From Code the Dream's GitHub account to <strong>your</strong> GitHub account", "Click <strong>Fork</strong>, and then <strong>Create fork</strong>"],
              ["2. Clone", "From <strong>your fork</strong> on GitHub to your computer", "<code>git clone</code> with your fork's SSH address"]
            ]
          },
          ask: "Why do you clone your fork and not the shared repository?",
          answer: "You can push only to a repository that you own. Your fork belongs to you, so your pushes and pull requests work there."
        },
        {
          title: "Clone your fork, not the original",
          steps: [
            "Open <strong>your fork</strong> on GitHub. The address is <code>github.com/your-username/python-intro-homework</code>.",
            "Click the green <strong>Code</strong> button, choose the <strong>SSH</strong> tab, and copy the address.",
            "In the terminal, go to the folder for your class work, for example <code>cd ~/python_class</code>.",
            "Type <code>git clone</code>, a space, and paste the address."
          ],
          lang: "bash",
          code: "cd ~/python_class\ngit clone git@github.com:your-username/python-intro-homework.git",
          output: "Cloning into 'python-intro-homework'...",
          note: "Git then shows a few lines about its progress. When it finishes, ls shows a new python-intro-homework folder.",
          ask: "A classmate copied <code>git@github.com:Code-the-Dream-School/python-intro-homework.git</code>. Is it the right address?",
          answer: "No. That address belongs to the shared repository, so the classmate cannot push to it. The right address starts with <code>git@github.com:</code> and then <strong>your</strong> username."
        }
      ]
    },
    {
      id: "submit",
      title: "Commits, branches, and pull requests",
      slides: [
        {
          title: "Test your setup with hello.py",
          points: [
            "<code>git add</code> chooses which changes go into your next commit.",
            "<code>git commit -m \"message\"</code> saves a <strong>commit</strong>: a snapshot of your files, with a message that describes the change.",
            "<code>git push</code> sends your commits to your fork on GitHub."
          ],
          lang: "bash",
          code: 'cd python-intro-homework\npython hello.py\ngit add hello.py\ngit commit -m "Add hello.py"\ngit push origin main',
          output: "Hello, my name is Maya Ortiz\n[main 99e92af] Add hello.py\n 1 file changed, 1 insertion(+)\n create mode 100644 hello.py\nEnumerating objects: 4, done.\nCounting objects: 100% (4/4), done.\nDelta compression using up to 8 threads\nCompressing objects: 100% (2/2), done.\nWriting objects: 100% (3/3), 357 bytes | 357.00 KiB/s, done.\nTotal 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)\nTo github.com:your-username/python-intro-homework.git\n   363a8d3..99e92af  main -> main",
          ask: "After <code>git push</code>, how can you check that it worked?",
          answer: "Open your fork on GitHub and look for <code>hello.py</code> in the file list. If it is there, Git, GitHub, and Python all work together."
        },
        {
          title: "Work on an assignment branch",
          points: [
            "A <strong>branch</strong> is a separate line of work. Your assignment goes on its own branch, and <code>main</code> stays clean.",
            "<code>git checkout main</code> and <code>git pull origin main</code> make sure you start from the newest <code>main</code>. \"Already up to date\" is a normal message.",
            "<code>git checkout -b assignment-2</code> creates the branch and switches to it. You will learn more about branches in Week 3."
          ],
          lang: "bash",
          code: "git checkout main\ngit pull origin main\ngit checkout -b assignment-2\nmkdir -p week-2/assignment-2",
          output: "Already on 'main'\nYour branch is up to date with 'origin/main'.\nFrom github.com:your-username/python-intro-homework\n * branch            main       -> FETCH_HEAD\nAlready up to date.\nSwitched to a new branch 'assignment-2'",
          ask: "Later, you want to check which branch you are on. Which command shows it?",
          answer: "<code>git status</code>. Its first line says <code>On branch assignment-2</code>."
        },
        {
          title: "Save your work with commits",
          points: [
            "Commit often. Each commit is a point in your history that you can return to.",
            "Write a message that describes what changed, such as \"Add warmup1 and warmup2 for week 2\".",
            "<code>git log --oneline</code> lists your commits, one on each line. Each line starts with a short <strong>hash</strong>, a code that identifies the commit."
          ],
          lang: "bash",
          code: 'git add .\ngit commit -m "Add warmup1 and warmup2 for week 2"\ngit log --oneline',
          output: "[assignment-2 2584add] Add warmup1 and warmup2 for week 2\n 2 files changed, 2 insertions(+)\n create mode 100644 week-2/assignment-2/warmup1.py\n create mode 100644 week-2/assignment-2/warmup2.py\n2584add Add warmup1 and warmup2 for week 2\n99e92af Add hello.py\n363a8d3 Initial commit",
          note: "Your hashes will be different. Warmup 3 asks you to paste your own git status output (before and after git add .) and your own git log --oneline output as comments.",
          ask: "In <code>git log --oneline</code>, is the newest commit at the top or at the bottom?",
          answer: "The newest commit is at the top. \"Add warmup1 and warmup2 for week 2\" is the most recent commit, and \"Initial commit\" is the oldest."
        },
        {
          title: "Open the pull request on your own fork",
          points: [
            "<code>git push origin assignment-2</code> sends your branch to your fork. Then GitHub shows a <strong>Compare &amp; pull request</strong> button.",
            "A pull request has a <strong>base</strong> (where the changes go) and a <strong>compare</strong> (where the changes come from).",
            "Because your repository is a fork, GitHub sets the base to <code>Code-the-Dream-School/python-intro-homework</code>. <strong>Change it to your own fork</strong> before you click <strong>Create pull request</strong>."
          ],
          table: {
            head: ["", "Base repository", "Pull request link"],
            rows: [
              ["Correct", "<code>your-username/python-intro-homework</code>, branch <code>main</code>", "<code>github.com/your-username/python-intro-homework/pull/1</code>"],
              ["Wrong", "<code>Code-the-Dream-School/python-intro-homework</code>", "<code>github.com/Code-the-Dream-School/python-intro-homework/pull/57</code>"]
            ]
          },
          ask: "Your pull request link contains <code>Code-the-Dream-School</code>. What should you do?",
          answer: "Close that pull request. Open a new one, and set the base repository to <code>your-username/python-intro-homework</code>. Your work is safe, because it is still on your branch."
        },
        {
          title: "This week's assignment",
          points: [
            "Do all of your work on the <code>assignment-2</code> branch, inside <code>week-2/assignment-2/</code>.",
            "Start with the <strong>Read First</strong> task. Your explanations are graded, and the exact text of each message is not graded.",
            "Run every file from the terminal with <code>python</code> and the file name."
          ],
          table: {
            head: ["File", "What it does"],
            rows: [
              ["<code>read_first.txt</code>", "Your answers about three terminal error messages"],
              ["<code>warmup1.py</code>", "Prints <code>Python is working!</code>, with the command and its output pasted as comments"],
              ["<code>warmup2.py</code>", "Asks for today's date with <code>input()</code> and prints it in a sentence. The comments list your real navigation commands."],
              ["<code>warmup3.py</code>", "Your real <code>git status</code> output before and after <code>git add .</code>, a sentence about what changed, your real <code>git log --oneline</code> output, and a message about what you learned"],
              ["<code>warmup4.py</code>", "A tip calculator that someone else wrote, with your five answers as comments and the bug fixed"],
              ["<code>mini_project.py</code>", "Converts Fahrenheit to Celsius with <code>(fahrenheit - 32) * 5 / 9</code> and shows one decimal place"]
            ]
          },
          ask: "Which warmup must run without an error, even though it is about an error?",
          answer: "Warmup 4. Predict, run the script, and read the error. Then fix the bug, so the file you submit runs without an error and the bill is still 40.50."
        }
      ]
    }
  ],

  // ------------------------------------------------------------------
  // PREDICT-THEN-CHECK
  // lang: "bash" items were run in a real terminal (zsh on macOS).
  // ------------------------------------------------------------------
  predict: [
    {
      title: "Where am I now?",
      concept: "cd and pwd",
      lang: "bash",
      code: "cd ~/python_class/working\ncd ..\ncd python-intro-homework\npwd",
      output: "/Users/student/python_class/python-intro-homework",
      explain: [
        "Line 1 uses <code>~</code>, so it starts from the home folder and goes into <code>python_class/working</code>.",
        "<code>cd ..</code> goes up one level, to <code>python_class</code>.",
        "<code>python-intro-homework</code> is inside <code>python_class</code>, so the relative path on line 3 works.",
        "<code>pwd</code> prints the full, absolute path."
      ]
    },
    {
      title: "Two folders at once",
      concept: "mkdir -p and ls",
      lang: "bash",
      code: "cd ~\nmkdir -p projects/week2\ncd projects\nls",
      output: "week2",
      explain: [
        "<code>mkdir -p</code> creates <code>projects</code> and the <code>week2</code> folder inside it.",
        "After <code>cd projects</code>, you are inside <code>projects</code>.",
        "<code>ls</code> lists only what is inside the current folder, so it shows <code>week2</code>."
      ]
    },
    {
      title: "Hidden files",
      concept: "ls and ls -a",
      lang: "bash",
      code: "cd ~/python_class/working\nls\nls -a",
      output: "notes.txt\n.\t\t..\t\t.venv\t\tnotes.txt",
      explain: [
        "The <code>working</code> folder has a virtual environment in <code>.venv</code>, but plain <code>ls</code> does not show it.",
        "A name that starts with a dot is <strong>hidden</strong>. <code>ls -a</code> shows all files, including hidden ones.",
        "<code>.</code> means this folder, and <code>..</code> means the parent folder."
      ]
    },
    {
      title: "A quiet program",
      concept: "Standard output",
      code: 'print("Calculating your total...")\nprice = 4.25\nquantity = 6\ntotal = price * quantity',
      output: "Calculating your total...",
      explain: [
        "Python runs all four lines, and it calculates <code>total</code> correctly.",
        "The terminal shows only what the program prints. Only line 1 calls <code>print()</code>.",
        "No output after a line means that the line did not print anything. It does not mean an error happened."
      ]
    },
    {
      title: "Lines before the error",
      concept: "Errors in the terminal",
      code: 'print("Step 1: load the data")\nprint("Step 2: check the data")\nprint(f"Step 3: {result}")\nprint("Step 4: done")',
      output: "Step 1: load the data\nStep 2: check the data\nTraceback (most recent call last):\n  File \"main.py\", line 3, in <module>\n    print(f\"Step 3: {result}\")\n                     ^^^^^^\nNameError: name 'result' is not defined",
      explain: [
        "Python runs the script from top to bottom, so lines 1 and 2 print first.",
        "Line 3 uses <code>result</code>, but the code never creates it. Python stops with a <code>NameError</code>.",
        "Line 4 never runs, because Python stops at the first error."
      ]
    },
    {
      title: "Order of operations",
      concept: "Parentheses in a formula",
      code: 'fahrenheit = 100\nprint(fahrenheit - 32 * 5 / 9)\nprint((fahrenheit - 32) * 5 / 9)\nprint(f"{(fahrenheit - 32) * 5 / 9:.1f}")',
      output: "82.22222222222223\n37.77777777777778\n37.8",
      explain: [
        "Python does <code>*</code> and <code>/</code> before <code>-</code>. On line 2, it calculates <code>32 * 5 / 9</code> first and subtracts that from 100. The answer is wrong.",
        "On line 3, the parentheses make Python subtract 32 first. 100°F is about 37.8°C, so this answer is correct.",
        "<code>:.1f</code> shows exactly one decimal place, and it rounds the number."
      ]
    },
    {
      title: "Newest first",
      concept: "git log --oneline",
      lang: "bash",
      code: '# You made these commits, in this order:\n#   1. "Add hello.py"\n#   2. "Add warmup1 and warmup2 for week 2"\n#   3. "Add warmup3"\ngit log --oneline',
      output: "edd637a Add warmup3\n2584add Add warmup1 and warmup2 for week 2\n99e92af Add hello.py\n363a8d3 Initial commit",
      explain: [
        "<code>git log --oneline</code> shows the <strong>newest</strong> commit at the top.",
        "Each line starts with a short hash. Your hashes will be different, because every commit gets its own hash.",
        "\"Initial commit\" came from the original repository before you forked it. In the real homework repository, you may see more of these older commits."
      ]
    }
  ],

  // ------------------------------------------------------------------
  // ERROR DETECTIVE
  // lang: "bash" cases were run in a real terminal (zsh on macOS) with the
  // paths changed to /Users/student. Python cases were checked by the checker.
  // ------------------------------------------------------------------
  errorDetective: [
    {
      title: "The folder is already there",
      lang: "bash",
      code: "cd ~/python_class/python-intro-homework\nmkdir -p week-2/assignment-2\nmkdir week-2",
      traceback: "mkdir: week-2: File exists",
      where: 3,
      what: "File exists",
      why: "Line 2 already created <code>week-2</code>. On line 3, <code>mkdir</code> cannot create a second folder with the same name, so it stops. Your folder and your files are safe.",
      fix: "cd ~/python_class/python-intro-homework\nmkdir -p week-2/assignment-2\nls",
      takeaway: "This message means that the folder already exists, so you do not need to create it again. Use <code>ls</code> to see what is there. <code>mkdir -p</code> does not show this message for a folder that already exists."
    },
    {
      title: "Clone twice",
      lang: "bash",
      code: "cd ~/python_class\ngit clone git@github.com:your-username/python-intro-homework.git",
      traceback: "fatal: destination path 'python-intro-homework' already exists and is not an empty directory.",
      where: 2,
      what: "Git did not clone the repository",
      why: "You already cloned your fork into this folder. \"Destination path\" means the folder where Git wants to put the copy. A folder with that name already exists, so Git stops and does not change it.",
      fix: "cd ~/python_class/python-intro-homework\ngit status",
      takeaway: "You clone a repository only once. After that, use <code>cd</code> to go into the folder and keep working. \"Fatal\" sounds serious, but here it only means that Git stopped."
    },
    {
      title: "Push to where?",
      lang: "bash",
      code: "git checkout -b assignment-2\ngit add .\ngit commit -m \"Add warmup1\"\ngit push",
      traceback: "fatal: The current branch assignment-2 has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin assignment-2\n\nTo have this happen automatically for branches without a tracking\nupstream, see 'push.autoSetupRemote' in 'git help config'.",
      where: 4,
      what: "Git did not push",
      why: "This message is long and confusing, and that is normal. The new branch exists only on your computer, and you did not tell Git where to send it. An \"upstream branch\" is the matching branch on GitHub.",
      fix: "git checkout -b assignment-2\ngit add .\ngit commit -m \"Add warmup1\"\ngit push origin assignment-2",
      takeaway: "Name the remote and the branch every time: <code>git push origin assignment-2</code>. Your commit is safe on your computer, so you can run the push again."
    },
    {
      title: "Nothing to commit",
      lang: "bash",
      code: 'git commit -m "Add warmup1"',
      traceback: "On branch assignment-2\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\tweek-2/assignment-2/\n\nnothing added to commit but untracked files present (use \"git add\" to track)",
      where: 1,
      what: "Git did not make a commit",
      why: "Git saves only the changes that you add first. The new folder is <strong>untracked</strong>, which means Git sees it but was never asked to save it. The last line tells you to use <code>git add</code>.",
      fix: 'git add week-2/assignment-2/warmup1.py\ngit commit -m "Add warmup1"',
      takeaway: "Git messages often include the fix in parentheses. Read the whole message, and remember the order: add, then commit, then push."
    },
    {
      title: "Kilometers to miles",
      code: 'km = input("Distance in kilometers: ")\nmiles = km / 1.609\nprint(f"That is {miles:.1f} miles.")',
      input: "5",
      traceback: 'Traceback (most recent call last):\n  File "main.py", line 2, in <module>\n    miles = km / 1.609\n            ~~~^~~~~~~\nTypeError: unsupported operand type(s) for /: \'str\' and \'float\'',
      where: 2,
      what: "TypeError",
      why: "<code>input()</code> always returns a string, so <code>km</code> is <code>\"5\"</code>. Python cannot divide a string by a number. An \"operand\" is a value on either side of an operator such as <code>/</code>.",
      fix: 'km = float(input("Distance in kilometers: "))\nmiles = km / 1.609\nprint(f"That is {miles:.1f} miles.")',
      fixInput: "5",
      takeaway: "This error is the same in the terminal as in Week 1. Convert input with <code>float()</code> when the user may type a decimal number."
    },
    {
      title: "A command inside the code",
      code: '# Command:\npython warmup1.py\n# Output: Python is working!\nprint("Python is working!")',
      traceback: '  File "main.py", line 2\n    python warmup1.py\n           ^^^^^^^\nSyntaxError: invalid syntax',
      where: 2,
      what: "SyntaxError",
      why: "Line 2 is a terminal command. Python reads every line that does not start with <code>#</code>, so it tries to read the command as Python code and cannot.",
      fix: '# Command: python warmup1.py\n# Output: Python is working!\nprint("Python is working!")',
      takeaway: "When you paste commands or output from the terminal into a <code>.py</code> file, start every pasted line with <code>#</code>. Then Python skips those lines."
    },
    {
      title: "The average is too high",
      silent: true,
      code: 'score1 = float(input("First test score: "))\nscore2 = float(input("Second test score: "))\naverage = score1 + score2 / 2\nprint(f"Average: {average:.1f}")',
      input: "80\n90",
      traceback: "First test score: 80\nSecond test score: 90\nAverage: 125.0",
      expected: "The average of 80 and 90 should be 85.0.",
      where: 3,
      what: "No error, but the answer is wrong",
      why: "Python divides before it adds. Line 3 calculates <code>90 / 2</code> first and then adds 80, so the result is 125.0.",
      fix: 'score1 = float(input("First test score: "))\nscore2 = float(input("Second test score: "))\naverage = (score1 + score2) / 2\nprint(f"Average: {average:.1f}")',
      fixInput: "80\n90",
      takeaway: "Use parentheses when a formula must do one step first. The temperature formula in this week's mini-project needs them too: <code>(fahrenheit - 32) * 5 / 9</code>."
    }
  ],

  // ------------------------------------------------------------------
  // AI CODE REVIEW
  // Every example runs without an error but misses real assignment requirements.
  // ------------------------------------------------------------------
  aiReview: [
    {
      title: "The temperature converter",
      section: "Mini-project",
      request: "Write a Python program that converts Fahrenheit to Celsius.",
      requirements: [
        "Asks the user for a temperature in Fahrenheit with <code>input()</code>",
        "Converts the input with <code>float()</code>, so decimal temperatures work",
        "Uses the formula <code>(fahrenheit - 32) * 5 / 9</code>",
        "Prints the result with an <strong>f-string</strong>",
        "Shows exactly <strong>one</strong> decimal place, for example <code>72.0°F is 22.2°C.</code>"
      ],
      code: 'temp = float(input("Enter a temperature in Fahrenheit: "))\ncelsius = (temp - 32) * 5 / 9\nprint("The temperature in Celsius is " + str(celsius))',
      sampleInput: "72",
      testInput: "98.6",
      sampleOutput: "Enter a temperature in Fahrenheit: 72\nThe temperature in Celsius is 22.22222222222222",
      issues: [
        {
          lines: [3],
          title: "It does not show one decimal place",
          detail: "The output is <code>22.22222222222222</code>. The assignment asks for exactly one decimal place: <code>{celsius:.1f}</code> shows <code>22.2</code>."
        },
        {
          lines: [3],
          title: "It uses + instead of an f-string",
          detail: "The code works, but the assignment asks for an f-string. An f-string is also shorter, because you do not need <code>str()</code>."
        },
        {
          lines: [3],
          title: "The output does not match the example format",
          detail: "The assignment shows <code>72.0°F is 22.2°C.</code> This output does not show the Fahrenheit temperature, the degree signs, or the period at the end."
        }
      ],
      strengths: [
        "It converts the input with <code>float()</code>, so decimal temperatures such as 98.6 work.",
        "The formula is correct, and the parentheses are in the right place.",
        "The prompt matches the assignment's example exactly."
      ],
      followUp: "The AI's sample run used 72, and the code worked. Which test values would you try? The assignment lists 72, 32, and 212."
    },
    {
      title: "A shorter formula",
      section: "Mini-project",
      request: "Show me Python code for 72 degrees Fahrenheit in Celsius with one decimal.",
      requirements: [
        "Asks the user for a temperature with <code>input()</code>",
        "Uses the formula <code>celsius = (fahrenheit - 32) * 5 / 9</code>, exactly as written",
        "Prints the result with an f-string",
        "Shows exactly one decimal place"
      ],
      code: 'fahrenheit = 72.0\ncelsius = (fahrenheit - 32) / 1.8\nprint(f"{fahrenheit}°F is {celsius:.1f}°C.")',
      sampleOutput: "72.0°F is 22.2°C.",
      issues: [
        {
          lines: [1],
          title: "The temperature is typed into the code",
          detail: "The program always converts 72. The assignment asks the <strong>user</strong> for the temperature with <code>input()</code>. The request said \"72 degrees\", so the AI did exactly what it was asked."
        },
        {
          lines: [2],
          title: "It uses a different formula",
          detail: "Dividing by 1.8 gives the same answer, because 9 / 5 is 1.8. However, the assignment says to use <code>(fahrenheit - 32) * 5 / 9</code> exactly as written."
        }
      ],
      strengths: [
        "The output matches the assignment's format exactly, including the degree signs.",
        "It uses an f-string with <code>:.1f</code> for one decimal place.",
        "The variable names <code>fahrenheit</code> and <code>celsius</code> are clear."
      ],
      followUp: "The output is perfect, but the program still misses two requirements. How would you change the request so the AI writes what the assignment asks for?"
    },
    {
      title: "Today's date",
      section: "Warmup 2",
      request: "Write warmup2.py for my Python class: print today's date in a sentence, and add my navigation commands as comments.",
      requirements: [
        "Asks <code>\"What is today's date? \"</code> with <code>input()</code>",
        "Prints the date the user typed in a sentence",
        "Has comments at the top with <strong>your own</strong> navigation commands (<code>cd</code>, <code>ls</code>, <code>pwd</code>)"
      ],
      code: '# Navigation commands I used:\n# cd Desktop/python-intro-homework\n# ls\n# cd week-2/assignment-2\ntoday = "April 24, 2026"\nprint("You said today is " + today + ".")',
      sampleOutput: "You said today is April 24, 2026.",
      issues: [
        {
          lines: [5],
          title: "The date is typed into the code",
          detail: "The program does not ask the user anything. It always prints April 24, 2026. Line 5 should be <code>today = input(\"What is today's date? \")</code>."
        },
        {
          lines: [2, 3, 4],
          title: "These are not your commands",
          detail: "The AI copied the example paths from the assignment. It cannot know which commands <strong>you</strong> typed. Paste the commands from your own terminal."
        }
      ],
      strengths: [
        "The output sentence matches the assignment's format.",
        "The comments are at the top of the file, where the assignment asks for them."
      ],
      followUp: "Some parts of an assignment are proof of your own work, such as your commands, your git status, and your git log. Which parts of this week's assignment can only come from your own computer?"
    }
  ],

  // ------------------------------------------------------------------
  // BUG CLINIC: common problems this week and a submission checklist
  // ------------------------------------------------------------------
  bugClinic: {
    commonProblems: [
      { q: "In <code>read_first.txt</code>, did you explain each error in your own words, and not only paste the message? Your explanations are graded. The exact text of the messages is not graded.", tag: "Read First" },
      { q: "In Warmup 4, did you explain <em>why</em> the line failed and what happened to the lines after it? Your prediction is not graded. Is the bill still 40.50 after your fix?", tag: "Warmup 4" },
      { q: "Did you paste <code>git status</code> two times, once before <code>git add .</code> and once after it, and describe what changed?", tag: "Warmup 3" },
      { q: "Does your pull request link contain <code>Code-the-Dream-School</code>? Close it, and open a new one with your own fork as the base repository.", tag: "Pull request" },
      { q: "Did you copy the clone address from your own fork's page? It must start with <code>git@github.com:</code> and then your own username.", tag: "Clone" },
      { q: "Does <code>pwd</code> show the folder that contains your file? Use <code>ls</code> to check that the file is there.", tag: "Wrong folder" },
      { q: "Does your prompt start with <code>(.venv)</code>? Each new terminal needs the <code>source</code> command again.", tag: "Virtual environment" },
      { q: "Does the terminal say <code>command not found: python</code>? Try <code>python3</code>, or activate your virtual environment.", tag: "command not found" },
      { q: "Did you save the file in VS Code before you ran it? Look for a white dot on the file's tab.", tag: "VS Code" },
      { q: "Does <code>ssh -T git@github.com</code> say \"successfully authenticated\"? If it says \"Permission denied\", ask a mentor.", tag: "SSH" },
      { q: "On Windows, are you using Git Bash, and did you check <strong>Add Python to PATH</strong> when you installed Python?", tag: "Windows" },
      { q: "Does <code>git status</code> say <code>On branch assignment-2</code>?", tag: "Branch" },
      { q: "Did you convert the temperature with <code>float()</code> and show it with <code>:.1f</code>? Test 72, 32, and 212.", tag: "Mini-project" }
    ],
    submitChecklist: [
      "Your repository address has your username: github.com/your-username/python-intro-homework.",
      "You are on the assignment-2 branch, and your files are in week-2/assignment-2/.",
      "warmup1.py prints exactly Python is working! and has the command and its output as comments at the top.",
      "warmup2.py uses input(\"What is today's date? \"), prints the date in a sentence, and lists your real navigation commands as comments.",
      "read_first.txt is in your assignment-2 folder. For each of the three commands, it has the error message, which program reported it, and what went wrong. It also answers question 4.",
      "warmup3.py has your two git status outputs (before and after git add .) with one or two sentences about what changed, your own git log --oneline output, and a message about what you learned. It is committed too.",
      "warmup4.py has the tip calculator with the bug fixed, so it runs without an error and the bill is still 40.50. Its comments answer all five questions.",
      "mini_project.py uses input() with float(), the formula (fahrenheit - 32) * 5 / 9, and an f-string with one decimal place (72 gives 22.2, 32 gives 0.0, and 212 gives 100.0).",
      "You ran git add, git commit, and git push origin assignment-2.",
      "Your pull request goes from assignment-2 into main on your own fork, and its link does not contain Code-the-Dream-School (URL1).",
      "You recorded your video reflection and copied its link (URL2)."
    ]
  }
});

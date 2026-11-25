"""SessionStart hook: once per day, ask Claude to open the session with a quiz.

The first session started on a new day prints an instruction (which Claude
Code adds to the session's context) and records today's date in
.claude/quiz-last-date, so later sessions the same day start normally.
"""
import datetime
import os

project = os.environ.get("CLAUDE_PROJECT_DIR", os.getcwd())
stamp = os.path.join(project, ".claude", "quiz-last-date")
today = datetime.date.today().isoformat()

try:
    with open(stamp) as f:
        last = f.read().strip()
except OSError:
    last = ""

if last != today:
    with open(stamp, "w") as f:
        f.write(today + "\n")
    print(
        f"DAILY QUIZ ({today}): this is Cameron's first session today. "
        "Before any other work, run the daily-quiz skill (3 questions). "
        "If Cameron's first message is urgent, answer it briefly first, then "
        "offer the quiz."
    )

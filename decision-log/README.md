# decision-log

**A dated decision log in your project's own files.** For anyone who works with an AI assistant over many sessions, or with a team, and is tired of explaining the same decisions again. It records what was decided and why, what went wrong, and what is still open, and answers from those entries when you ask.

Claude's built-in memory is private to you. This log lives in the project, so your teammates and your other tools can read it too.

It writes only inside your project, only after you agree. It has no server and sends nothing anywhere. It is not Karigor Memory, and it needs no Karigor account.

**In Claude Code**, copy this folder to `~/.claude/skills/decision-log/`, or install the `karigor` plugin. Then say "log this decision: we chose Postgres because refunds need transactions", or ask "what does the decision log say about the database?".

`examples.md` is the test suite.

From Karigor Skills by Karigor AI Labs (github.com/Karigor-AI-Labs/karigor-skills). Free under CC BY 4.0.

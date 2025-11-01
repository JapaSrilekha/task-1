Design notes:
- DB: SQLite for simplicity. Tasks are flat (no relations) to keep schema 
simple for a fresher.
- Indexes on priority, status, due_date to support fast filtering.
- Insights: simple SQL group by and a rule-based summary string. No LLM used.
- Improvements: add users (JWT), pagination, better UI, edit/delete tasks,tests.
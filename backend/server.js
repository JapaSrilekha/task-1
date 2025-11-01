const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const crypto = require('crypto');
const { init } = require('./db');
async function main() {
const db = await init();
const app = express();
app.use(cors());
app.use(bodyParser.json());
// Create task
app.post('/tasks', async (req, res) => {
try {
const { title, description = '', priority = 'Low', due_date = null } =
req.body;
if (!title) return res.status(400).json({ error: 'title is required' });
const id = crypto.randomUUID();
const created_at = new Date().toISOString();
const status = 'open';
await db.run(
'INSERT INTO tasks (id, title, description, priority, due_date, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
id, title, description, priority, due_date, status, created_at
);
const task = { id, title, description, priority, due_date, status,
created_at };
res.status(201).json(task);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'server error' });
}
});
// List tasks with optional filters: ?status=...&priority=...
app.get('/tasks', async (req, res) => {
try {
const { status, priority, sort = 'due_date' } = req.query;
let sql = 'SELECT * FROM tasks';
const filters = [];
const params = [];
if (status) { filters.push('status = ?'); params.push(status); }
if (priority) { filters.push('priority = ?'); params.push(priority); }
if (filters.length) sql += ' WHERE ' + filters.join(' AND ');
sql += ' ORDER BY ' + (sort === 'created_at' ? 'created_at' :
'due_date') + ' ASC';
const rows = await db.all(sql, ...params);
res.json(rows);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'server error' });
}
});
// Update task (status or priority)
app.patch('/tasks/:id', async (req, res) => {
try {
const { id } = req.params;
const { status, priority } = req.body;
if (!status && !priority) return res.status(400).json({ error:
'nothing to update' });
const task = await db.get('SELECT * FROM tasks WHERE id = ?', id);
if (!task) return res.status(404).json({ error: 'task not found' });
const newStatus = status || task.status;
const newPriority = priority || task.priority;
await db.run('UPDATE tasks SET status = ?, priority = ? WHERE id = ?',
newStatus, newPriority, id);
const updated = await db.get('SELECT * FROM tasks WHERE id = ?', id);
res.json(updated);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'server error' });
}
});
// Insights
app.get('/insights', async (req, res) => {
try {
const total = await db.get('SELECT COUNT(*) as c FROM tasks');
const byPriority = await db.all('SELECT priority, COUNT(*) as count FROM tasks GROUP BY priority');
const dueSoon = await
db.all("SELECT * FROM tasks WHERE due_date IS NOT NULL AND date(due_date) <= date('now','+3 days') AND status != 'done'");
// busiest day (day with most due tasks)
const busiest = await
db.all("SELECT due_date, COUNT(*) as c FROM tasks WHERE due_date IS NOT NULL GROUP BY due_date ORDER BY c DESC LIMIT 1");
// simple readable summary
const high = byPriority.find(p => p.priority === 'High');
const highCount = high ? high.count : 0;
const summary = `You have ${total.c} task(s). Most urgent: $
{highCount} High priority. ${dueSoon.length} task(s) due within 3 days.`;
res.json({ total: total.c, byPriority, dueSoonCount: dueSoon.length,
busiestDay: busiest[0] || null, summary });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'server error' });
}
});
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server started on port', PORT));
}
main();
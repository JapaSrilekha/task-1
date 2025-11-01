import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Insights from './components/Insights';
const API = 'http://localhost:4000';
function App() {
const [tasks, setTasks] = useState([]);
5
const [filter, setFilter] = useState({});
const [insights, setInsights] = useState(null);
async function loadTasks() {
const q = new URLSearchParams(filter).toString();
const res = await fetch(`${API}/tasks?${q}`);
const data = await res.json();
setTasks(data);
}
async function loadInsights() {
const res = await fetch(`${API}/insights`);
const data = await res.json();
setInsights(data);
}
useEffect(() => { loadTasks(); loadInsights(); }, [filter]);
return (
<div style={{ padding: 20, fontFamily: 'sans-serif' }}>
<h2>Task Tracker (Simple)</h2>
<TaskForm onCreate={() => { loadTasks(); loadInsights(); }} />
<div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
<div style={{ flex: 2 }}>
<div style={{ marginBottom: 10 }}>
<label>Filter: </label>
<select onChange={e => setFilter({ ...filter, status:
e.target.value || undefined })}>
<option value="">All</option>
<option value="open">Open</option>
<option value="in-progress">In-Progress</option>
<option value="done">Done</option>
</select>
<button onClick={() => setFilter({})} style={{ marginLeft: 10 }}
>Clear</button>
</div>
<TaskList tasks={tasks} onUpdate={() => { loadTasks();
loadInsights(); }} />
</div>
<div style={{ width: 300 }}>
<Insights data={insights} />
</div>
</div>
</div>
);
}
export default App;
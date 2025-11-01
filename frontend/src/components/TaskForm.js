import React, { useState } from 'react';
const API = 'http://localhost:4000';


export default function TaskForm({ onCreate }){
const [title, setTitle] = useState('');
const [desc, setDesc] = useState('');
const [priority, setPriority] = useState('Low');
const [due, setDue] = useState('');


async function submit(e){
e.preventDefault();
if (!title) return alert('Title required');
await fetch(`${API}/tasks`, {
method: 'POST', headers: {'Content-Type':'application/json'},
body: JSON.stringify({ title, description: desc, priority, due_date: due || null })
});
setTitle(''); setDesc(''); setDue(''); setPriority('Low');
if (onCreate) onCreate();
}


return (
<form onSubmit={submit} style={{ border: '1px solid #ddd', padding: 10 }}>
<h3>Add Task</h3>
<div><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" /></div>
<div><input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" /></div>
<div>
<label>Priority</label>
<select value={priority} onChange={e=>setPriority(e.target.value)}>
<option>Low</option>
<option>Medium</option>
<option>High</option>
</select>
</div>
<div>
<label>Due</label>
<input type="date" value={due} onChange={e=>setDue(e.target.value)} />
</div>
<button type="submit">Create</button>
</form>
);
}
import React from 'react';
const API = 'http://localhost:4000';
export default function TaskList({ tasks = [], onUpdate }){
async function changeStatus(id, status){
await fetch(`${API}/tasks/${id}`, { method: 'PATCH', headers:{'ContentType':'application/json'}, body: JSON.stringify({ status }) });
if (onUpdate) onUpdate();
}
return (
<div>
<h3>Tasks</h3>
<table border="1" cellPadding="6">
<thead><tr><th>Title</th><th>Priority</th><th>Due</th><th>Status</
th><th>Action</th></tr></thead>
<tbody>
{tasks.map(t => (
<tr key={t.id}>
<td>{t.title}</td>
<td>{t.priority}</td>
<td>{t.due_date ? t.due_date.split('T')[0] : '-'}</td>
<td>{t.status}</td>
<td>
{t.status !== 'done' && (
<button onClick={()=>changeStatus(t.id, 'done')}>Mark Done</
button>
)}
</td>
</tr>
))}
</tbody>
</table>
</div>
);
}
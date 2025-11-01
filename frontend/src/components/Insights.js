import React from 'react';
export default function Insights({ data }){
if (!data) return <div>Loading insights...</div>;
return (
<div style={{ border: '1px solid #ddd', padding: 10 }}>
8
<h3>Insights</h3>
<div>{data.summary}</div>
<div style={{ marginTop: 8 }}>
<strong>By priority:</strong>
<ul>
{data.byPriority.map(p => <li key={p.priority}>{p.priority}:
{p.count}</li>)}
</ul>
</div>
<div><strong>Due soon:</strong> {data.dueSoonCount}</div>
<div><strong>Busiest day:</strong> {data.busiestDay ? 
data.busiestDay.due_date : 'N/A'}</div>
</div>
);
}

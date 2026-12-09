import { useState, useEffect } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const refresh = () => window.tasks.list().then(setTasks);
  useEffect(() => { refresh(); }, []);

  const add = async () => {
    if (!title.trim()) return;
    await window.tasks.add(title.trim());
    setTitle("");
    refresh();
  };

  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 500, margin: "40px auto", padding: 20 }}>
      <h1>✅ Task Manager</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <input value={title} onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === "Enter" && add()}
          placeholder="New task..." style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }} />
        <button onClick={add} style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: "#89b4fa", fontWeight: 600 }}>Add</button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map(t => (
          <li key={t.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px", background: "#f5f5f5", borderRadius: 8, marginBottom: 6 }}>
            <input type="checkbox" checked={t.done} onChange={() => window.tasks.toggle(t.id).then(refresh)} />
            <span style={{ flex: 1, textDecoration: t.done ? "line-through" : "none" }}>{t.title}</span>
            <button onClick={() => window.tasks.del(t.id).then(refresh)} style={{ border: "none", background: "#f38ba8", borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

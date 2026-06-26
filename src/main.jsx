import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const key = "job-application-tracker";
const seed = [
  { id: 1, company: "Acme Labs", role: "Frontend Intern", status: "Applied", date: "2026-07-01" },
  { id: 2, company: "Bright Data", role: "Data Intern", status: "Interview", date: "2026-07-04" },
];

function loadItems() {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : seed;
}

function App() {
  const [items, setItems] = useState(loadItems);
  const [form, setForm] = useState({ company: "", role: "", status: "Applied", date: "" });

  function save(next) {
    setItems(next);
    localStorage.setItem(key, JSON.stringify(next));
  }

  function addItem(event) {
    event.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;
    save([{ id: Date.now(), ...form }, ...items]);
    setForm({ company: "", role: "", status: "Applied", date: "" });
  }

  return (
    <main className="shell">
      <header>
        <p className="eyebrow">Career Tracker</p>
        <h1>Job Application Tracker</h1>
      </header>
      <form onSubmit={addItem}>
        <input placeholder="Company" value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} />
        <input placeholder="Role" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} />
        <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
        <input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
        <button>Add</button>
      </form>
      <section className="table">
        {items.map((item) => (
          <article key={item.id}>
            <strong>{item.company}</strong>
            <span>{item.role}</span>
            <small>{item.status}</small>
            <time>{item.date || "No date"}</time>
          </article>
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);

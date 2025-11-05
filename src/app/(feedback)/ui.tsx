// app/feedback/ui.tsx
"use client";
import { useState } from "react";

type Item = { id: number; message: string; createdAt: string };

export default function Client({ initialItems }: { initialItems: Item[] }) {
    const [items, setItems] = useState<Item[]>(initialItems);
    const [msg, setMsg] = useState("");

    async function submit() {
        const res = await fetch("/api/feedback", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: msg.trim() }),
        });
        if (res.ok) {
            const created = (await res.json()) as Item;
            setItems((x) => [created, ...x]);
            setMsg("");
        }
    }

    async function refresh() {
        const res = await fetch("/api/feedback", { cache: "no-store" });
        if (res.ok) setItems(await res.json());
    }

    return (
        <div style={{ maxWidth: 520, margin: "40px auto", fontFamily: "ui-sans-serif" }}>
            <h1 style={{ fontSize: 24, fontWeight: 700 }}>Feedback Board</h1>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <input
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Write feedback…"
                    style={{ flex: 1, padding: 8, border: "1px solid #ddd", borderRadius: 6 }}
                />
                <button onClick={submit} disabled={!msg.trim()} style={{ padding: "8px 12px" }}>
                    Submit
                </button>
                <button onClick={refresh} style={{ padding: "8px 12px" }}>
                    Refresh
                </button>
            </div>
            <ul style={{ marginTop: 16, padding: 0, listStyle: "none" }}>
                {items.map((it) => (
                    <li key={it.id} style={{ padding: 10, borderBottom: "1px solid #eee" }}>
                        <div>{it.message}</div>
                        <small style={{ color: "#666" }}>
                            {new Date(it.createdAt).toLocaleString()}
                        </small>
                    </li>
                ))}
                {items.length === 0 && <li>No feedback yet.</li>}
            </ul>
        </div>
    );
}

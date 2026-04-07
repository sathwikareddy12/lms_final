import React from "react";
import { useApp } from "../../context/AppContext";

export default function NotificationsView() {
  const { state, dispatch } = useApp();
  const unread = state.notifications.filter((n) => n.isNew).length;

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>Notifications</h1>
        <button onClick={() => dispatch({ type: "MARK_ALL_READ" })} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", border: "1px solid #dde3ee", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 14 }}>✔ Mark all read</button>
      </div>
      <p style={{ color: "#666", marginBottom: 24 }}>{unread} unread notifications</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {state.notifications.map((n) => (
          <div key={n.id} style={{ background: n.isNew ? "#f8f9ff" : "#fff", borderRadius: 12, padding: 20, border: "1px solid #e8edf5", display: "flex", alignItems: "flex-start", gap: 14 }}>
            <span style={{ fontSize: 20 }}>{n.type === "warning" ? "⚠️" : n.type === "error" ? "🔴" : "ℹ️"}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, marginBottom: 4 }}>{n.message}</div>
              <div style={{ color: "#888", fontSize: 12 }}>{n.date}</div>
            </div>
            {n.isNew && (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ background: "#3b5bdb", color: "#fff", padding: "3px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600 }}>New</span>
                <button onClick={() => dispatch({ type: "DISMISS_NOTIFICATION", payload: n.id })} style={{ color: "#888", background: "none", border: "none", cursor: "pointer", fontSize: 14 }}>Dismiss</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
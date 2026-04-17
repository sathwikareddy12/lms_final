import React, { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { apiGetNotifications, apiMarkAllRead, apiDismissNotification } from "../../services/api";

export default function NotificationsView() {
  const { state, dispatch } = useApp();
  const unread = state.notifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    apiGetNotifications()
      .then(n => dispatch({ type: "SET_NOTIFICATIONS", payload: n }))
      .catch(console.error);
  }, [dispatch]);

  const handleMarkAllRead = async () => {
    try {
      await apiMarkAllRead();
      dispatch({ type: "MARK_NOTIFICATIONS_READ" });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDismiss = async (id) => {
    try {
      await apiDismissNotification(id);
      dispatch({ type: "DISMISS_NOTIFICATION", payload: id });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>Notifications</h1>
        <button onClick={handleMarkAllRead} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", border: "1px solid #dde3ee", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 14 }}>✔ Mark all read</button>
      </div>
      <p style={{ color: "#666", marginBottom: 24 }}>{unread} unread notifications</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {state.notifications.map((n) => {
          const isNew = !n.isRead;
          return (
            <div key={n._id} style={{ background: isNew ? "#f8f9ff" : "#fff", borderRadius: 12, padding: 20, border: "1px solid #e8edf5", display: "flex", alignItems: "flex-start", gap: 14 }}>
              <span style={{ fontSize: 20 }}>{n.type === "reminder" ? "⚠️" : n.type === "overdue" ? "🔴" : "ℹ️"}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, marginBottom: 4 }}>{n.message}</div>
                <div style={{ color: "#888", fontSize: 12 }}>{new Date(n.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute:"2-digit" })}</div>
              </div>
              {isNew && (
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ background: "#3b5bdb", color: "#fff", padding: "3px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600 }}>New</span>
                </div>
              )}
              <button onClick={() => handleDismiss(n._id)} style={{ color: "#888", background: "none", border: "none", cursor: "pointer", fontSize: 14, marginLeft: "auto" }}>Dismiss</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
import React from "react";
import { useApp } from "../context/AppContext";

const navItems = [
  { key: "dashboard", label: "Dashboard", icon: "⊞" },
  { key: "browse", label: "Browse Books", icon: "📖" },
  { key: "borrowed", label: "My Borrowed Books", icon: "🗂" },
  { key: "notifications", label: "Notifications", icon: "🔔" },
  { key: "contact", label: "Contact Us", icon: "💬" },
];

export default function UserSidebar({ activePage, setActivePage }) {
  const { state, dispatch } = useApp();
  const unread = state.notifications.filter((n) => !n.isRead).length;

  return (
    <aside style={{ width: 280, minHeight: "100vh", background: "#0f1729", display: "flex", flexDirection: "column", padding: "20px 0" }}>
      <div style={{ padding: "0 20px 24px", borderBottom: "1px solid #1e2d4a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 40, height: 40, background: "#3b5bdb", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📚</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>LibraryPro</div>
            <div style={{ color: "#8899bb", fontSize: 12 }}>Member Portal</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 20px", borderBottom: "1px solid #1e2d4a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#1a2540", borderRadius: 10, padding: "10px 14px" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#3b5bdb", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>
            {state.currentUser?.name?.[0]}
          </div>
          <div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{state.currentUser?.name}</div>
            <div style={{ color: "#8899bb", fontSize: 12 }}>{state.currentUser?.email}</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: "16px 12px" }}>
        <div style={{ color: "#8899bb", fontSize: 11, fontWeight: 600, letterSpacing: 1, padding: "0 8px 8px" }}>NAVIGATION</div>
        {navItems.map((item) => (
          <button key={item.key} onClick={() => setActivePage(item.key)}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 4, background: activePage === item.key ? "#3b5bdb" : "transparent", color: activePage === item.key ? "#fff" : "#aab8cc", textAlign: "left", fontSize: 14, fontWeight: activePage === item.key ? 600 : 400, position: "relative" }}>
            <span>{item.icon}</span>
            {item.label}
            {item.key === "notifications" && unread > 0 && (
              <span style={{ marginLeft: "auto", background: "#e03131", color: "#fff", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>{unread}</span>
            )}
          </button>
        ))}
      </nav>

      <div style={{ padding: "0 12px 20px" }}>
        <button onClick={() => dispatch({ type: "LOGOUT" })}
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", background: "transparent", color: "#aab8cc", fontSize: 14 }}>
          ↪ Sign Out
        </button>
      </div>
    </aside>
  );
}
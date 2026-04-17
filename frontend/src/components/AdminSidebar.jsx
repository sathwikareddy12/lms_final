import React from "react";
import { useApp } from "../context/AppContext";

const navItems = [
  { key: "dashboard", label: "Dashboard", icon: "⊞" },
  { key: "notifications", label: "Notifications", icon: "📮" },
  { key: "addbook", label: "Add Book", icon: "➕" },
  { key: "allbooks", label: "All Books", icon: "📖" },
  { key: "borrowed", label: "Borrowed Books", icon: "🗂" },
  { key: "users", label: "All Users", icon: "👥" },
  { key: "latefee", label: "Late Fee Tracking", icon: "💲" },
];

export default function AdminSidebar({ activePage, setActivePage }) {
  const { state, dispatch } = useApp();

  return (
    <aside style={{ width: 280, minHeight: "100vh", background: "#0f1729", display: "flex", flexDirection: "column", padding: "20px 0" }}>
      <div style={{ padding: "0 20px 24px", borderBottom: "1px solid #1e2d4a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 40, height: 40, background: "#3b5bdb", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📚</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>LibraFlow</div>
            <div style={{ color: "#8899bb", fontSize: 12 }}>Admin Panel</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 20px", borderBottom: "1px solid #1e2d4a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#1a2540", borderRadius: 10, padding: "10px 14px" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#3b5bdb", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>A</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>Admin User</div>
            <div style={{ color: "#8899bb", fontSize: 12 }}>admin@library.com</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: "16px 12px" }}>
        <div style={{ color: "#8899bb", fontSize: 11, fontWeight: 600, letterSpacing: 1, padding: "0 8px 8px" }}>NAVIGATION</div>
        {navItems.map((item) => (
          <button key={item.key} onClick={() => setActivePage(item.key)}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 4, background: activePage === item.key ? "#3b5bdb" : "transparent", color: activePage === item.key ? "#fff" : "#aab8cc", textAlign: "left", fontSize: 14, fontWeight: activePage === item.key ? 600 : 400 }}>
            <span>{item.icon}</span>
            {item.label}
            {item.key === "notifications" && state.notifications.filter((n) => n.status === "Pending").length > 0 && (
              <span style={{ marginLeft: "auto", background: "#e03131", color: "#fff", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>{state.notifications.filter((n) => n.status === "Pending").length}</span>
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
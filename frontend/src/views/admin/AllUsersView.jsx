// import React, { useState } from "react";
// import { useApp } from "../../context/AppContext";
// import { getUserStats } from "../../controllers/adminController";

// export default function AllUsersView() {
//   const { state } = useApp();
//   const [search, setSearch] = useState("");

//   const filtered = state.users.filter((u) =>
//     u.name.toLowerCase().includes(search.toLowerCase()) ||
//     u.email.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div style={{ padding: 32 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>All Users</h1>
//       <p style={{ color: "#666", marginBottom: 24 }}>Manage library members ({state.users.length} members)</p>
//       <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search by name or email..." style={{ width: "100%", padding: "12px 16px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, marginBottom: 20, outline: "none", boxSizing: "border-box" }} />
//       <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
//         {filtered.map((u) => {
//           const s = getUserStats(state.borrowedBooks, u.id);
//           return (
//             <div key={u.id} style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #e8edf5", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//               <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
//                 <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#eef2ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, color: "#3b5bdb" }}>{u.name[0]}</div>
//                 <div>
//                   <div style={{ fontWeight: 700, fontSize: 16 }}>{u.name}</div>
//                   <div style={{ color: "#666", fontSize: 13 }}>{u.email}</div>
//                   <div style={{ color: "#888", fontSize: 12 }}>{u.phone}</div>
//                   <div style={{ color: "#aaa", fontSize: 12 }}>📅 Joined {u.joined}</div>
//                 </div>
//               </div>
//               <div style={{ display: "flex", gap: 10 }}>
//                 <span style={{ background: "#e8f4fd", color: "#1971c2", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>📋 {s.active} active</span>
//                 {s.overdue > 0 && <span style={{ background: "#fee8e8", color: "#e03131", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>⚠️ {s.overdue} overdue</span>}
//                 <span style={{ background: "#e6f9ee", color: "#2d9348", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>{s.returned} returned</span>
//                 {s.fees > 0 && <span style={{ background: "#fff3e0", color: "#e07b39", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>💲 ${s.fees.toFixed(2)} fees</span>}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { apiGetAllUsers } from "../../services/api";

export default function AllUsersView() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => { apiGetAllUsers().then(setUsers).catch(console.error); }, []);

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  function formatDate(d) {
    return d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
  }

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>All Users</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>Manage library members ({users.length} members)</p>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search by name or email..." style={{ width: "100%", padding: "12px 16px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, marginBottom: 20, outline: "none", boxSizing: "border-box" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((u) => (
          <div key={u._id} style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #e8edf5", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#eef2ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, color: "#3b5bdb" }}>{u.name[0]}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{u.name}</div>
                <div style={{ color: "#666", fontSize: 13 }}>{u.email}</div>
                <div style={{ color: "#888", fontSize: 12 }}>{u.phone}</div>
                <div style={{ color: "#aaa", fontSize: 12 }}>📅 Joined {formatDate(u.createdAt)}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <span style={{ background: "#e8f4fd", color: "#1971c2", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>📋 {u.active} active</span>
              {u.overdue > 0 && <span style={{ background: "#fee8e8", color: "#e03131", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>⚠️ {u.overdue} overdue</span>}
              <span style={{ background: "#e6f9ee", color: "#2d9348", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>{u.returned} returned</span>
              {u.fees > 0 && <span style={{ background: "#fff3e0", color: "#e07b39", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>💲 ${u.fees.toFixed(2)} fees</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
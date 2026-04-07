// import React from "react";
// import { useApp } from "../../context/AppContext";
// import { getAdminStats } from "../../controllers/borrowController";

// export default function AdminDashboardView() {
//   const { state } = useApp();
//   const stats = getAdminStats(state.books, state.borrowedBooks, state.users);
//   const recent = [...state.borrowedBooks].reverse().slice(0, 5);

//   const cards = [
//     { label: "Total Books", value: stats.totalBooks, sub: "Across all copies", icon: "📖", color: "#4a90d9", bg: "#e8f0fe" },
//     { label: "Currently Borrowed", value: stats.currentlyBorrowed, sub: "Active loans", icon: "📋", color: "#e07b39", bg: "#fff3e0" },
//     { label: "Returned", value: stats.returned, sub: "Completed loans", icon: "✅", color: "#2d9348", bg: "#e6f9ee" },
//     { label: "Overdue", value: stats.overdue, sub: "Past due date", icon: "⚠️", color: "#e03131", bg: "#fee8e8" },
//     { label: "Total Members", value: stats.totalMembers, sub: "Registered users", icon: "👥", color: "#7c3aed", bg: "#ede9fe" },
//     { label: "Total Late Fees", value: `$${stats.totalFees.toFixed(2)}`, sub: "All time", icon: "💲", color: "#e07b39", bg: "#fff3e0" },
//   ];

//   const topBooks = state.books.slice(0, 6);

//   return (
//     <div style={{ padding: 32 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Admin Dashboard</h1>
//       <p style={{ color: "#666", marginBottom: 28 }}>Overview of library operations</p>

//       <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
//         {cards.map((c) => (
//           <div key={c.label} style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #e8edf5", display: "flex", alignItems: "center", gap: 16 }}>
//             <div style={{ width: 52, height: 52, borderRadius: 12, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{c.icon}</div>
//             <div>
//               <div style={{ color: "#888", fontSize: 13 }}>{c.label}</div>
//               <div style={{ color: c.color, fontWeight: 700, fontSize: 24 }}>{c.value}</div>
//               <div style={{ color: "#aaa", fontSize: 12 }}>{c.sub}</div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
//         <div style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #e8edf5" }}>
//           <h3 style={{ margin: "0 0 16px", fontSize: 16 }}>Recent Activity</h3>
//           {recent.map((b) => (
//             <div key={b.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f0f2f5" }}>
//               <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                 <div style={{ width: 36, height: 36, borderRadius: 8, background: b.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>📖</div>
//                 <div>
//                   <div style={{ fontWeight: 600, fontSize: 14 }}>{b.bookTitle}</div>
//                   <div style={{ color: "#888", fontSize: 12 }}>{b.userName} · {b.borrowedDate}</div>
//                 </div>
//               </div>
//               <span style={{ background: b.status === "overdue" ? "#fee8e8" : b.status === "returned" ? "#e6f9ee" : "#e8f4fd", color: b.status === "overdue" ? "#e03131" : b.status === "returned" ? "#2d9348" : "#1971c2", padding: "3px 10px", borderRadius: 12, fontSize: 12 }}>{b.status}</span>
//             </div>
//           ))}
//         </div>
//         <div style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #e8edf5" }}>
//           <h3 style={{ margin: "0 0 16px", fontSize: 16 }}>Book Availability</h3>
//           {topBooks.map((b) => (
//             <div key={b.id} style={{ marginBottom: 14 }}>
//               <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
//                 <span>{b.title}</span>
//                 <span style={{ color: "#666" }}>{b.available}/{b.copies}</span>
//               </div>
//               <div style={{ height: 6, background: "#f0f2f5", borderRadius: 4 }}>
//                 <div style={{ height: 6, borderRadius: 4, background: b.available / b.copies > 0.5 ? "#2d9348" : b.available > 0 ? "#e07b39" : "#e03131", width: `${(b.available / b.copies) * 100}%` }} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { apiGetStats, apiGetAllBorrows } from "../../services/api";

export default function AdminDashboardView() {
  const [stats, setStats] = useState({});
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    apiGetStats().then(setStats).catch(console.error);
    apiGetAllBorrows().then((d) => setRecent(d.slice(0, 5))).catch(console.error);
  }, []);

  const cards = [
    { label: "Total Books", value: stats.totalBooks, sub: "Across all copies", icon: "📖", color: "#4a90d9", bg: "#e8f0fe" },
    { label: "Currently Borrowed", value: stats.currentlyBorrowed, sub: "Active loans", icon: "📋", color: "#e07b39", bg: "#fff3e0" },
    { label: "Returned", value: stats.returned, sub: "Completed loans", icon: "✅", color: "#2d9348", bg: "#e6f9ee" },
    { label: "Overdue", value: stats.overdue, sub: "Past due date", icon: "⚠️", color: "#e03131", bg: "#fee8e8" },
    { label: "Total Members", value: stats.totalMembers, sub: "Registered users", icon: "👥", color: "#7c3aed", bg: "#ede9fe" },
    { label: "Total Late Fees", value: stats.totalFees ? `$${stats.totalFees.toFixed(2)}` : "$0.00", sub: "All time", icon: "💲", color: "#e07b39", bg: "#fff3e0" },
  ];

  function formatDate(d) {
    return d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
  }

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Admin Dashboard</h1>
      <p style={{ color: "#666", marginBottom: 28 }}>Overview of library operations</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
        {cards.map((c) => (
          <div key={c.label} style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #e8edf5", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: 12, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{c.icon}</div>
            <div>
              <div style={{ color: "#888", fontSize: 13 }}>{c.label}</div>
              <div style={{ color: c.color, fontWeight: 700, fontSize: 24 }}>{c.value ?? "—"}</div>
              <div style={{ color: "#aaa", fontSize: 12 }}>{c.sub}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #e8edf5" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 16 }}>Recent Activity</h3>
        {recent.map((b) => (
          <div key={b._id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f0f2f5" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: b.book?.color || "#4a90d9", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>📖</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{b.book?.title}</div>
                <div style={{ color: "#888", fontSize: 12 }}>{b.user?.name} · {formatDate(b.borrowedDate)}</div>
              </div>
            </div>
            <span style={{ background: b.status === "overdue" ? "#fee8e8" : b.status === "returned" ? "#e6f9ee" : "#e8f4fd", color: b.status === "overdue" ? "#e03131" : b.status === "returned" ? "#2d9348" : "#1971c2", padding: "3px 10px", borderRadius: 12, fontSize: 12 }}>{b.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
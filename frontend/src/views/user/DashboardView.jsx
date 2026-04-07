// import React from "react";
// import { useApp } from "../../context/AppContext";
// import { getUserStats } from "../../controllers/borrowController";

// export default function DashboardView() {
//   const { state } = useApp();
//   const userId = 1;
//   const stats = getUserStats(state.borrowedBooks, userId);
//   const myBooks = state.borrowedBooks.filter((b) => b.userId === userId);
//   const notReturned = myBooks.filter((b) => b.status !== "returned");
//   const returned = myBooks.filter((b) => b.status === "returned");

//   const statCards = [
//     { label: "Currently Borrowed", value: stats.borrowed, icon: "📘", color: "#4a90d9", bg: "#e8f0fe" },
//     { label: "Returned", value: stats.returned, icon: "✅", color: "#2d9348", bg: "#e6f9ee" },
//     { label: "Overdue", value: stats.overdue, icon: "⚠️", color: "#e03131", bg: "#fee8e8" },
//     { label: "Total Fees", value: `$${stats.totalFees.toFixed(2)}`, icon: "💲", color: "#e07b39", bg: "#fff3e0" },
//   ];

//   return (
//     <div style={{ padding: 32 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>My Dashboard</h1>
//       <p style={{ color: "#666", marginBottom: 28 }}>Welcome back, {state.currentUser?.name}</p>

//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
//         {statCards.map((s) => (
//           <div key={s.label} style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #e8edf5", display: "flex", alignItems: "center", gap: 16 }}>
//             <div style={{ width: 48, height: 48, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.icon}</div>
//             <div>
//               <div style={{ color: "#888", fontSize: 13 }}>{s.label}</div>
//               <div style={{ color: s.color, fontWeight: 700, fontSize: 22 }}>{s.value}</div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
//         <div style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #e8edf5" }}>
//           <h3 style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8, fontSize: 16 }}>🕐 Books Not Yet Returned ({notReturned.length})</h3>
//           {notReturned.map((b) => (
//             <div key={b.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f0f2f5" }}>
//               <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                 <div style={{ width: 36, height: 36, borderRadius: 8, background: b.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16 }}>📖</div>
//                 <div>
//                   <div style={{ fontWeight: 600, fontSize: 14 }}>{b.bookTitle}</div>
//                   <div style={{ color: "#888", fontSize: 12 }}>Due: {b.dueDate}</div>
//                 </div>
//               </div>
//               <div style={{ textAlign: "right" }}>
//                 <span style={{ background: b.status === "overdue" ? "#fee8e8" : "#e8f4fd", color: b.status === "overdue" ? "#e03131" : "#1971c2", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
//                   {b.status === "overdue" ? `${b.daysLate}d late` : `${b.daysLeft}d left`}
//                 </span>
//                 {b.fee > 0 && <div style={{ color: "#e03131", fontWeight: 700, fontSize: 13, marginTop: 4 }}>${b.fee.toFixed(2)}</div>}
//               </div>
//             </div>
//           ))}
//         </div>

//         <div style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #e8edf5" }}>
//           <h3 style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8, fontSize: 16 }}>✅ Return History ({returned.length})</h3>
//           {returned.map((b) => (
//             <div key={b.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f0f2f5" }}>
//               <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                 <div style={{ width: 36, height: 36, borderRadius: 8, background: b.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16 }}>📖</div>
//                 <div>
//                   <div style={{ fontWeight: 600, fontSize: 14 }}>{b.bookTitle}</div>
//                   <div style={{ color: "#888", fontSize: 12 }}>Returned: {b.returnedDate}</div>
//                 </div>
//               </div>
//               {b.fee > 0 && <span style={{ color: "#e03131", fontWeight: 600, fontSize: 13 }}>${b.fee.toFixed(2)} fee</span>}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { apiGetMyBorrows, apiReturnBook } from "../../services/api";

export default function DashboardView() {
  const { state } = useApp();
  const [borrows, setBorrows] = useState([]);

  useEffect(() => {
    apiGetMyBorrows().then(setBorrows).catch(console.error);
  }, []);

  const notReturned = borrows.filter((b) => b.status !== "returned");
  const returned = borrows.filter((b) => b.status === "returned");
  const totalFees = borrows.reduce((s, b) => s + b.fee, 0);

  const statCards = [
    { label: "Currently Borrowed", value: notReturned.length, icon: "📘", color: "#4a90d9", bg: "#e8f0fe" },
    { label: "Returned", value: returned.length, icon: "✅", color: "#2d9348", bg: "#e6f9ee" },
    { label: "Overdue", value: borrows.filter((b) => b.status === "overdue").length, icon: "⚠️", color: "#e03131", bg: "#fee8e8" },
    { label: "Total Fees", value: `$${totalFees.toFixed(2)}`, icon: "💲", color: "#e07b39", bg: "#fff3e0" },
  ];

  function formatDate(d) {
    return d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
  }

  function getDaysLeft(dueDate) {
    const diff = Math.ceil((new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24));
    return diff;
  }

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>My Dashboard</h1>
      <p style={{ color: "#666", marginBottom: 28 }}>Welcome back, {state.currentUser?.name}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {statCards.map((s) => (
          <div key={s.label} style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #e8edf5", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 48, height: 48, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.icon}</div>
            <div>
              <div style={{ color: "#888", fontSize: 13 }}>{s.label}</div>
              <div style={{ color: s.color, fontWeight: 700, fontSize: 22 }}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #e8edf5" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16 }}>🕐 Books Not Yet Returned ({notReturned.length})</h3>
          {notReturned.map((b) => {
            const days = getDaysLeft(b.dueDate);
            return (
              <div key={b._id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f0f2f5" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: b.book?.color || "#4a90d9", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>📖</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{b.book?.title}</div>
                    <div style={{ color: "#888", fontSize: 12 }}>Due: {formatDate(b.dueDate)}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ background: b.status === "overdue" ? "#fee8e8" : "#e8f4fd", color: b.status === "overdue" ? "#e03131" : "#1971c2", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                    {b.status === "overdue" ? `${Math.abs(days)}d late` : `${days}d left`}
                  </span>
                  {b.fee > 0 && <div style={{ color: "#e03131", fontWeight: 700, fontSize: 13, marginTop: 4 }}>${b.fee.toFixed(2)}</div>}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #e8edf5" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16 }}>✅ Return History ({returned.length})</h3>
          {returned.map((b) => (
            <div key={b._id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f0f2f5" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: b.book?.color || "#4a90d9", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>📖</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{b.book?.title}</div>
                  <div style={{ color: "#888", fontSize: 12 }}>Returned: {formatDate(b.returnedDate)}</div>
                </div>
              </div>
              {b.fee > 0 && <span style={{ color: "#e03131", fontWeight: 600, fontSize: 13 }}>${b.fee.toFixed(2)} fee</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
// import React from "react";
// import { useApp } from "../../context/AppContext";
// import { getLateFees, getLateFeeStats } from "../../controllers/adminController";

// export default function LateFeeView() {
//   const { state } = useApp();
//   const fees = getLateFees(state.borrowedBooks);
//   const stats = getLateFeeStats(fees);

//   return (
//     <div style={{ padding: 32 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Late Fee Tracking</h1>
//       <p style={{ color: "#666", marginBottom: 28 }}>Monitor and track overdue fees</p>
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
//         {[{ label: "Total Late Fees", value: `$${stats.total.toFixed(2)}`, icon: "💲", color: "#1971c2" }, { label: "Pending Collection", value: `$${stats.pending.toFixed(2)}`, icon: "⚠️", color: "#e03131" }, { label: "Collected", value: `$${stats.collected.toFixed(2)}`, icon: "💲", color: "#2d9348" }].map((s) => (
//           <div key={s.label} style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #e8edf5", textAlign: "center" }}>
//             <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
//             <div style={{ color: s.color, fontWeight: 700, fontSize: 28 }}>{s.value}</div>
//             <div style={{ color: "#888", fontSize: 13 }}>{s.label}</div>
//           </div>
//         ))}
//       </div>
//       <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
//         <div style={{ padding: "16px 20px", borderBottom: "1px solid #e8edf5", fontWeight: 600, fontSize: 16 }}>Fee Records ({fees.length})</div>
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead>
//             <tr style={{ background: "#f8f9fb" }}>
//               {["Book", "User", "Due Date", "Returned", "Status", "Fee"].map((h) => (
//                 <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>{h}</th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {fees.map((f, i) => (
//               <tr key={i} style={{ borderBottom: "1px solid #f0f2f5" }}>
//                 <td style={{ padding: "14px 16px", fontWeight: 600, fontSize: 14 }}>{f.book}</td>
//                 <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{f.user}</td>
//                 <td style={{ padding: "14px 16px", color: "#e03131", fontSize: 14, fontWeight: 500 }}>{f.dueDate}</td>
//                 <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{f.returned}</td>
//                 <td style={{ padding: "14px 16px" }}>
//                   <span style={{ padding: "4px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: f.status === "Paid" ? "#e6f9ee" : "#fff3e0", color: f.status === "Paid" ? "#2d9348" : "#e07b39" }}>{f.status}</span>
//                 </td>
//                 <td style={{ padding: "14px 16px", color: "#e03131", fontWeight: 700, fontSize: 14 }}>${f.fee.toFixed(2)}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { apiGetLateFees } from "../../services/api";

export default function LateFeeView() {
  const [fees, setFees] = useState([]);

  useEffect(() => { apiGetLateFees().then(setFees).catch(console.error); }, []);

  const total = fees.reduce((s, f) => s + f.fee, 0);
  const collected = fees.filter((f) => f.returnedDate).reduce((s, f) => s + f.fee, 0);
  const pending = total - collected;

  function formatDate(d) {
    return d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Not yet";
  }

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Late Fee Tracking</h1>
      <p style={{ color: "#666", marginBottom: 28 }}>Monitor and track overdue fees</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
        {[{ label: "Total Late Fees", value: `₹${total.toFixed(2)}`, icon: "₹", color: "#1971c2" }, { label: "Pending Collection", value: `₹${pending.toFixed(2)}`, icon: "⚠️", color: "#e03131" }, { label: "Collected", value: `₹${collected.toFixed(2)}`, icon: "₹", color: "#2d9348" }].map((s) => (
          <div key={s.label} style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #e8edf5", textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ color: s.color, fontWeight: 700, fontSize: 28 }}>{s.value}</div>
            <div style={{ color: "#888", fontSize: 13 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #e8edf5", fontWeight: 600, fontSize: 16 }}>Fee Records ({fees.length})</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8f9fb" }}>
              {["Book", "User", "Due Date", "Returned", "Status", "Fee"].map((h) => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {fees.map((f) => (
              <tr key={f._id} style={{ borderBottom: "1px solid #f0f2f5" }}>
                <td style={{ padding: "14px 16px", fontWeight: 600, fontSize: 14 }}>{f.book?.title}</td>
                <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{f.user?.name}</td>
                <td style={{ padding: "14px 16px", color: "#e03131", fontSize: 14, fontWeight: 500 }}>{formatDate(f.dueDate)}</td>
                <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{formatDate(f.returnedDate)}</td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ padding: "4px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: f.returnedDate ? "#e6f9ee" : "#fff3e0", color: f.returnedDate ? "#2d9348" : "#e07b39" }}>{f.returnedDate ? "Paid" : "Pending"}</span>
                </td>
                <td style={{ padding: "14px 16px", color: "#e03131", fontWeight: 700, fontSize: 14 }}>₹{f.fee.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
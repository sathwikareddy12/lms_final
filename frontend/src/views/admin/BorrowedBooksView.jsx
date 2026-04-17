// import React, { useState } from "react";
// import { useApp } from "../../context/AppContext";
// import { getAdminBorrows } from "../../controllers/borrowController";

// export default function AdminBorrowedBooksView() {
//   const { state, dispatch } = useApp();
//   const [filter, setFilter] = useState("All");
//   const [search, setSearch] = useState("");

//   const all = state.borrowedBooks;
//   const filtered = getAdminBorrows(all, filter).filter((b) =>
//     b.bookTitle.toLowerCase().includes(search.toLowerCase()) ||
//     b.userName.toLowerCase().includes(search.toLowerCase())
//   );

//   const counts = { All: all.length, Borrowed: all.filter((b) => b.status === "borrowed").length, Overdue: all.filter((b) => b.status === "overdue").length, Returned: all.filter((b) => b.status === "returned").length };

//   return (
//     <div style={{ padding: 32 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Borrowed Books</h1>
//       <p style={{ color: "#666", marginBottom: 24 }}>Track all borrowing activity</p>
//       <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
//         {Object.entries(counts).map(([k, v]) => (
//           <button key={k} onClick={() => setFilter(k)} style={{ padding: "8px 16px", border: "1px solid #dde3ee", borderRadius: 8, background: filter === k ? "#3b5bdb" : "#fff", color: filter === k ? "#fff" : "#444", fontSize: 13, cursor: "pointer", fontWeight: filter === k ? 600 : 400 }}>{k} ({v})</button>
//         ))}
//       </div>
//       <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search by book title or user name..." style={{ width: "100%", padding: "12px 16px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, marginBottom: 20, outline: "none", boxSizing: "border-box" }} />
//       <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead>
//             <tr style={{ background: "#f8f9fb" }}>
//               {["Book", "User", "Borrowed", "Due Date", "Status", "Late Fee", "Action"].map((h) => (
//                 <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>{h}</th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {filtered.map((b) => (
//               <tr key={b.id} style={{ borderBottom: "1px solid #f0f2f5" }}>
//                 <td style={{ padding: "14px 16px", fontWeight: 600, fontSize: 14 }}>{b.bookTitle}</td>
//                 <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{b.userName}</td>
//                 <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{b.borrowedDate}</td>
//                 <td style={{ padding: "14px 16px", fontSize: 14 }}>
//                   <span style={{ color: b.status === "overdue" ? "#e03131" : "#333" }}>{b.dueDate}</span>
//                   {b.status !== "returned" && <div style={{ fontSize: 11, color: "#888" }}>{b.status === "overdue" ? `${b.daysLate}d late` : `${b.daysLeft}d left`}</div>}
//                 </td>
//                 <td style={{ padding: "14px 16px" }}>
//                   <span style={{ padding: "4px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: b.status === "overdue" ? "#fee8e8" : b.status === "returned" ? "#e6f9ee" : "#e8f4fd", color: b.status === "overdue" ? "#e03131" : b.status === "returned" ? "#2d9348" : "#1971c2" }}>{b.status}</span>
//                 </td>
//                 <td style={{ padding: "14px 16px", color: b.fee > 0 ? "#e03131" : "#888", fontWeight: b.fee > 0 ? 600 : 400, fontSize: 14 }}>{b.fee > 0 ? `$${b.fee.toFixed(2)}` : "—"}</td>
//                 <td style={{ padding: "14px 16px" }}>
//                   {b.status !== "returned" && (
//                     <button onClick={() => dispatch({ type: "RETURN_BOOK", payload: b.id })} style={{ display: "flex", alignItems: "center", gap: 4, padding: "6px 12px", border: "1px solid #dde3ee", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 13 }}>↩ Return</button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { apiGetAllBorrows, apiReturnBook } from "../../services/api";

export default function AdminBorrowedBooksView() {
  const [borrows, setBorrows] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    apiGetAllBorrows(filter).then(setBorrows).catch(console.error);
  }, [filter]);

  async function handleReturn(id) {
    try {
      const updated = await apiReturnBook(id);
      setBorrows((prev) => prev.map((b) => b._id === id ? { ...b, status: "returned", returnedDate: updated.returnedDate, fee: updated.fee } : b));
    } catch (err) { alert(err.message); }
  }

  function formatDate(d) {
    return d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
  }

  function getDaysInfo(b) {
    const diff = Math.ceil((new Date(b.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
    if (b.status === "overdue") return `${Math.abs(diff)}d late`;
    return `${diff}d left`;
  }

  const filtered = borrows.filter((b) =>
    b.book?.title?.toLowerCase().includes(search.toLowerCase()) ||
    b.user?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const counts = {
    All: borrows.length,
    Borrowed: borrows.filter((b) => b.status === "borrowed").length,
    Overdue: borrows.filter((b) => b.status === "overdue").length,
    Returned: borrows.filter((b) => b.status === "returned").length,
  };

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Borrowed Books</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>Track all borrowing activity</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {Object.entries(counts).map(([k, v]) => (
          <button key={k} onClick={() => setFilter(k)} style={{ padding: "8px 16px", border: "1px solid #dde3ee", borderRadius: 8, background: filter === k ? "#3b5bdb" : "#fff", color: filter === k ? "#fff" : "#444", fontSize: 13, cursor: "pointer" }}>{k} ({v})</button>
        ))}
      </div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search by book title or user name..." style={{ width: "100%", padding: "12px 16px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, marginBottom: 20, outline: "none", boxSizing: "border-box" }} />
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8f9fb" }}>
              {["Book", "User", "Borrowed", "Due Date", "Status", "Late Fee", "Action"].map((h) => (
                <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b._id} style={{ borderBottom: "1px solid #f0f2f5" }}>
                <td style={{ padding: "14px 16px", fontWeight: 600, fontSize: 14 }}>{b.book?.title}</td>
                <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{b.user?.name}</td>
                <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{formatDate(b.borrowedDate)}</td>
                <td style={{ padding: "14px 16px", fontSize: 14 }}>
                  <span style={{ color: b.status === "overdue" ? "#e03131" : "#333" }}>{formatDate(b.dueDate)}</span>
                  {b.status !== "returned" && <div style={{ fontSize: 11, color: "#888" }}>{getDaysInfo(b)}</div>}
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ padding: "4px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: b.status === "overdue" ? "#fee8e8" : b.status === "returned" ? "#e6f9ee" : "#e8f4fd", color: b.status === "overdue" ? "#e03131" : b.status === "returned" ? "#2d9348" : "#1971c2" }}>{b.status}</span>
                </td>
                <td style={{ padding: "14px 16px", color: b.fee > 0 ? "#e03131" : "#888", fontWeight: b.fee > 0 ? 600 : 400, fontSize: 14 }}>{b.fee > 0 ? `₹${b.fee.toFixed(2)}` : "—"}</td>
                <td style={{ padding: "14px 16px" }}>
                  {["borrowed", "overdue"].includes(b.status) && (
                    <button onClick={() => handleReturn(b._id)} style={{ display: "flex", alignItems: "center", gap: 4, padding: "6px 12px", border: "1px solid #dde3ee", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 13 }}>↩ Return</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
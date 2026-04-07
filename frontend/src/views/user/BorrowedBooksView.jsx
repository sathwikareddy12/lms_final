// import React from "react";
// import { useApp } from "../../context/AppContext";
// import { getUserBorrows } from "../../controllers/borrowController";

// export default function BorrowedBooksView() {
//   const { state, dispatch } = useApp();
//   const myBooks = getUserBorrows(state.borrowedBooks, 1);

//   function handleReturn(id) {
//     dispatch({ type: "RETURN_BOOK", payload: id });
//   }

//   return (
//     <div style={{ padding: 32 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>My Borrowed Books</h1>
//       <p style={{ color: "#666", marginBottom: 28 }}>Track your borrowing history</p>
//       <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//         {myBooks.map((b) => (
//           <div key={b.id} style={{ background: "#fff", borderRadius: 12, padding: 20, border: b.status === "overdue" ? "1px solid #fcc" : "1px solid #e8edf5", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//             <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
//               <div style={{ width: 56, height: 56, borderRadius: 10, background: b.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 24 }}>📖</div>
//               <div>
//                 <div style={{ fontWeight: 700, fontSize: 16 }}>{b.bookTitle}</div>
//                 <div style={{ color: "#666", fontSize: 13 }}>{b.author}</div>
//                 <div style={{ color: "#888", fontSize: 12, marginTop: 4 }}>Borrowed: {b.borrowedDate} &nbsp; Due: {b.dueDate} {b.returnedDate && `· Returned: ${b.returnedDate}`}</div>
//               </div>
//             </div>
//             <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
//               <span style={{ padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, background: b.status === "overdue" ? "#fee8e8" : b.status === "returned" ? "#e6f9ee" : "#e8f4fd", color: b.status === "overdue" ? "#e03131" : b.status === "returned" ? "#2d9348" : "#1971c2" }}>
//                 {b.status === "overdue" ? `${b.daysLate}d overdue` : b.status === "returned" ? "Returned" : `${b.daysLeft}d left`}
//               </span>
//               {b.fee > 0 && <div style={{ color: "#e03131", fontWeight: 600, fontSize: 13 }}>Fee: ${b.fee.toFixed(2)}</div>}
//               {b.status !== "returned" && (
//                 <button onClick={() => handleReturn(b.id)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", border: "1px solid #dde3ee", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 13 }}>↩ Return</button>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { apiGetMyBorrows, apiReturnBook } from "../../services/api";

export default function BorrowedBooksView() {
  const [borrows, setBorrows] = useState([]);

  useEffect(() => { apiGetMyBorrows().then(setBorrows).catch(console.error); }, []);

  async function handleReturn(id) {
    try {
      const updated = await apiReturnBook(id);
      setBorrows((prev) => prev.map((b) => b._id === id ? updated : b));
    } catch (err) { alert(err.message); }
  }

  function formatDate(d) {
    return d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
  }

  function getDaysLeft(dueDate) {
    return Math.ceil((new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24));
  }

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>My Borrowed Books</h1>
      <p style={{ color: "#666", marginBottom: 28 }}>Track your borrowing history</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {borrows.map((b) => {
          const days = getDaysLeft(b.dueDate);
          return (
            <div key={b._id} style={{ background: "#fff", borderRadius: 12, padding: 20, border: b.status === "overdue" ? "1px solid #fcc" : "1px solid #e8edf5", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 56, height: 56, borderRadius: 10, background: b.book?.color || "#4a90d9", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 24 }}>📖</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{b.book?.title}</div>
                  <div style={{ color: "#666", fontSize: 13 }}>{b.book?.author}</div>
                  <div style={{ color: "#888", fontSize: 12, marginTop: 4 }}>Borrowed: {formatDate(b.borrowedDate)} · Due: {formatDate(b.dueDate)} {b.returnedDate && `· Returned: ${formatDate(b.returnedDate)}`}</div>
                </div>
              </div>
              <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <span style={{ padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, background: b.status === "overdue" ? "#fee8e8" : b.status === "returned" ? "#e6f9ee" : "#e8f4fd", color: b.status === "overdue" ? "#e03131" : b.status === "returned" ? "#2d9348" : "#1971c2" }}>
                  {b.status === "overdue" ? `${Math.abs(days)}d overdue` : b.status === "returned" ? "Returned" : `${days}d left`}
                </span>
                {b.fee > 0 && <div style={{ color: "#e03131", fontWeight: 600, fontSize: 13 }}>Fee: ${b.fee.toFixed(2)}</div>}
                {b.status !== "returned" && (
                  <button onClick={() => handleReturn(b._id)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", border: "1px solid #dde3ee", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 13 }}>↩ Return</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
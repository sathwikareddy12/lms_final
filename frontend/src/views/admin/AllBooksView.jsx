// import React, { useState } from "react";
// import { useApp } from "../../context/AppContext";

// export default function AllBooksView() {
//   const { state, dispatch } = useApp();
//   const [search, setSearch] = useState("");

//   const filtered = state.books.filter((b) =>
//     b.title.toLowerCase().includes(search.toLowerCase()) ||
//     b.author.toLowerCase().includes(search.toLowerCase()) ||
//     b.genre.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div style={{ padding: 32 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>All Books</h1>
//       <p style={{ color: "#666", marginBottom: 24 }}>Manage the library's book collection ({state.books.length} books)</p>
//       <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search by title, author, or genre..." style={{ width: "100%", padding: "12px 16px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, marginBottom: 20, outline: "none", boxSizing: "border-box" }} />
//       <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead>
//             <tr style={{ background: "#f8f9fb" }}>
//               {["Book", "Genre", "Year", "Copies", "Available", "Actions"].map((h) => (
//                 <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>{h}</th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {filtered.map((b) => (
//               <tr key={b.id} style={{ borderBottom: "1px solid #f0f2f5" }}>
//                 <td style={{ padding: "14px 16px" }}>
//                   <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                     <div style={{ width: 36, height: 36, borderRadius: 8, background: b.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>📖</div>
//                     <div>
//                       <div style={{ fontWeight: 600, fontSize: 14 }}>{b.title}</div>
//                       <div style={{ color: "#888", fontSize: 12 }}>{b.author}</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td style={{ padding: "14px 16px" }}><span style={{ background: "#f0f2f5", padding: "4px 10px", borderRadius: 6, fontSize: 12 }}>{b.genre}</span></td>
//                 <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{b.year}</td>
//                 <td style={{ padding: "14px 16px", fontSize: 14 }}>{b.copies}</td>
//                 <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 600, color: b.available > 2 ? "#2d9348" : b.available > 0 ? "#e07b39" : "#e03131" }}>{b.available}</td>
//                 <td style={{ padding: "14px 16px" }}>
//                   <div style={{ display: "flex", gap: 8 }}>
//                     <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "#4a90d9" }}>✏️</button>
//                     <button onClick={() => { if (window.confirm("Delete this book?")) dispatch({ type: "DELETE_BOOK", payload: b.id }); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "#e03131" }}>🗑</button>
//                   </div>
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
import { apiGetBooks, apiDeleteBook } from "../../services/api";
import { RESOURCE_TYPES } from "../../models/libraryModel";

export default function AllBooksView() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [resourceType, setResourceType] = useState("All Resource Types");

  useEffect(() => { 
    const filterOption = resourceType === "All Resource Types" ? [] : [resourceType];
    apiGetBooks(search, filterOption).then(setBooks).catch(console.error); 
  }, [search, resourceType]);

  async function handleDelete(id) {
    if (!window.confirm("Delete this book?")) return;
    try {
      await apiDeleteBook(id);
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (err) { alert(err.message); }
  }

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>All Books</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>Manage the library's collection ({books.length} items)</p>
      <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search by title or author..." style={{ flex: 1, padding: "12px 16px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
        <select value={resourceType} onChange={(e) => setResourceType(e.target.value)} style={{ padding: "12px 16px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, outline: "none", backgroundColor: "#fff", cursor: "pointer", width: 240 }}>
          <option value="All Resource Types">All Resource Types</option>
          {RESOURCE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8f9fb" }}>
              {["Book", "Year", "Copies", "Available", "Actions"].map((h) => (
                <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {books.map((b) => (
              <tr key={b._id} style={{ borderBottom: "1px solid #f0f2f5" }}>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: b.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>📖</div>
                    <div><div style={{ fontWeight: 600, fontSize: 14 }}>{b.title}</div><div style={{ color: "#888", fontSize: 12 }}>{b.author}</div></div>
                  </div>
                </td>

                <td style={{ padding: "14px 16px", color: "#666", fontSize: 14 }}>{b.year}</td>
                <td style={{ padding: "14px 16px", fontSize: 14 }}>{b.copies}</td>
                <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 600, color: b.available > 2 ? "#2d9348" : b.available > 0 ? "#e07b39" : "#e03131" }}>{b.available}</td>
                <td style={{ padding: "14px 16px" }}>
                  <button onClick={() => handleDelete(b._id)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "#e03131" }}>🗑</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
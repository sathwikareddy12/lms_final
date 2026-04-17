// import React, { useState } from "react";
// import { useApp } from "../../context/AppContext";
// import { filterBooks, getBooksForUser, createBorrowRecord } from "../../controllers/bookController";
// import { GENRES } from "../../models/libraryModel";

// export default function BrowseBooksView() {
//   const { state, dispatch } = useApp();
//   const [search, setSearch] = useState("");
//   const [genre, setGenre] = useState("All");
//   const userId = 1;

//   const enriched = getBooksForUser(state.books, state.borrowedBooks, userId);
//   const filtered = filterBooks(enriched, search, genre);

//   function handleBorrow(book) {
//     if (book.available < 1 || book.alreadyBorrowed) return;
//     const record = createBorrowRecord(book, userId, state.currentUser.name);
//     dispatch({ type: "BORROW_BOOK", payload: record });
//     alert(`Successfully borrowed "${book.title}"!`);
//   }

//   return (
//     <div style={{ padding: 32 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Browse Books</h1>
//       <p style={{ color: "#666", marginBottom: 24 }}>Explore and borrow from our collection</p>

//       <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search by title or author..." style={{ width: "100%", padding: "12px 16px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, marginBottom: 16, outline: "none", boxSizing: "border-box" }} />

//       <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
//         {["All", ...GENRES].map((g) => (
//           <button key={g} onClick={() => setGenre(g)} style={{ padding: "6px 14px", borderRadius: 20, border: "1px solid #dde3ee", background: genre === g ? "#3b5bdb" : "#fff", color: genre === g ? "#fff" : "#444", fontSize: 13, cursor: "pointer", fontWeight: genre === g ? 600 : 400 }}>{g}</button>
//         ))}
//       </div>

//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
//         {filtered.map((book) => (
//           <div key={book.id} style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
//             <div style={{ height: 160, background: book.color + "22", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
//               <div style={{ width: 80, height: 110, background: book.color, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 28 }}>📖</div>
//               <div style={{ position: "absolute", top: 8, right: 8, background: "#2d9348", color: "#fff", padding: "3px 8px", borderRadius: 12, fontSize: 12, fontWeight: 600 }}>{book.available} left</div>
//             </div>
//             <div style={{ padding: 16 }}>
//               <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{book.title}</div>
//               <div style={{ color: "#666", fontSize: 13, marginBottom: 8 }}>{book.author}</div>
//               <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
//                 <span style={{ background: "#f0f2f5", padding: "2px 8px", borderRadius: 4, fontSize: 11 }}>{book.genre}</span>
//                 <span style={{ background: "#f0f2f5", padding: "2px 8px", borderRadius: 4, fontSize: 11 }}>{book.year}</span>
//               </div>
//               <p style={{ color: "#888", fontSize: 12, marginBottom: 12 }}>{book.description}</p>
//               <button onClick={() => handleBorrow(book)} disabled={book.alreadyBorrowed || book.available < 1}
//                 style={{ width: "100%", padding: "10px", background: book.alreadyBorrowed ? "#f0f2f5" : "#3b5bdb", color: book.alreadyBorrowed ? "#888" : "#fff", border: "none", borderRadius: 8, fontWeight: 600, cursor: book.alreadyBorrowed ? "default" : "pointer", fontSize: 14 }}>
//                 {book.alreadyBorrowed ? "Already Borrowed" : "Borrow Book"}
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { apiGetBooks, apiBorrowBook, apiGetMyBorrows, apiGetNotifications } from "../../services/api";
import { RESOURCE_TYPES } from "../../models/libraryModel";
import { useApp } from "../../context/AppContext";

export default function BrowseBooksView() {
  const { dispatch } = useApp();
  const [books, setBooks] = useState([]);
  const [myBorrowedIds, setMyBorrowedIds] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  useEffect(() => {
    apiGetBooks(search, selectedCategories).then(setBooks).catch(console.error);
  }, [search, selectedCategories]);

  useEffect(() => {
    apiGetMyBorrows()
      .then((records) => setMyBorrowedIds(records.filter((r) => r.status !== "returned").map((r) => r.book?._id)))
      .catch(console.error);
  }, []);

  async function handleBorrow(book) {
    try {
      await apiBorrowBook(book._id);
      setMyBorrowedIds((prev) => [...prev, book._id]);
      setBooks((prev) => prev.map((b) => b._id === book._id ? { ...b, available: b.available - 1 } : b));
      // update notifications state immediately so badge shows up
      apiGetNotifications().then(n => dispatch({ type: "SET_NOTIFICATIONS", payload: n })).catch(console.error);
      alert(`Successfully borrowed "${book.title}"!`);
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Browse Books</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>Explore and borrow from our collection</p>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search by title or author..." style={{ width: "100%", padding: "12px 16px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, marginBottom: 16, outline: "none", boxSizing: "border-box" }} />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 13, alignSelf: "center", marginRight: 8, color: "#666" }}>Resource Type:</div>
        {RESOURCE_TYPES.map((type) => {
          const isActive = selectedCategories.includes(type);
          return (
            <button key={type} onClick={() => setSelectedCategories(prev => prev.includes(type) ? prev.filter(c => c !== type) : [...prev, type])} style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid #dde3ee", background: isActive ? "#2b8a3e" : "#fff", color: isActive ? "#fff" : "#444", fontSize: 13, cursor: "pointer" }}>{type}</button>
          )
        })}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {books.map((book) => {
          const alreadyBorrowed = myBorrowedIds.includes(book._id);
          return (
            <div key={book._id} style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
              <div style={{ height: 160, background: book.color + "22", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                <div style={{ width: 80, height: 110, background: book.color, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 28 }}>📖</div>
              </div>
              <div style={{ padding: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{book.title}</div>
                <div style={{ color: "#666", fontSize: 13, marginBottom: 8 }}>{book.author}</div>
                <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                  <span style={{ background: "#f0f2f5", padding: "2px 8px", borderRadius: 4, fontSize: 11 }}>{book.year}</span>
                  <span style={{ background: "#e6fcf5", color: "#087f5b", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>{book.resourceType || "Books"}</span>
                </div>
                <p style={{ color: "#888", fontSize: 12, marginBottom: 12 }}>{book.description}</p>
                {book.pdfUrl ? (
                  <div style={{ display: "flex", gap: 10 }}>
                    <a href={book.pdfUrl} target="_blank" rel="noreferrer" style={{ flex: 1, padding: "10px", background: "#3b5bdb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 14, textAlign: "center", textDecoration: "none" }}>View PDF</a>
                    <a href={book.pdfUrl} download style={{ flex: 1, padding: "10px", background: "#1a2540", color: "#fff", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 14, textAlign: "center", textDecoration: "none" }}>Download</a>
                  </div>
                ) : (
                  <button onClick={() => handleBorrow(book)} disabled={alreadyBorrowed || book.available < 1}
                    style={{ width: "100%", padding: "10px", background: alreadyBorrowed ? "#f0f2f5" : "#3b5bdb", color: alreadyBorrowed ? "#888" : "#fff", border: "none", borderRadius: 8, fontWeight: 600, cursor: alreadyBorrowed ? "default" : "pointer", fontSize: 14 }}>
                    {alreadyBorrowed ? "Already Borrowed" : "Borrow Book"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
// import React, { useState } from "react";
// import { useApp } from "../../context/AppContext";
// import { validateNewBook } from "../../controllers/bookController";
// import { GENRES, COVER_COLORS } from "../../models/libraryModel.js";

// export default function AddBookView() {
//   const { dispatch } = useApp();
//   const [form, setForm] = useState({ title: "", author: "", isbn: "", genre: "", year: "2026", copies: 1, color: COVER_COLORS[0], description: "" });
//   const [error, setError] = useState("");

//   function handleSubmit() {
//     const err = validateNewBook(form);
//     if (err) return setError(err);
//     dispatch({ type: "ADD_BOOK", payload: { ...form, copies: parseInt(form.copies), year: parseInt(form.year), available: parseInt(form.copies) } });
//     setForm({ title: "", author: "", isbn: "", genre: "", year: "2026", copies: 1, color: COVER_COLORS[0], description: "" });
//     setError("");
//     alert("Book added successfully!");
//   }

//   const inputStyle = { width: "100%", padding: "11px 14px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" };
//   const label = (text, required) => <label style={{ fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>{text} {required && <span style={{ color: "#e03131" }}>*</span>}</label>;

//   return (
//     <div style={{ padding: 32 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Add New Book</h1>
//       <p style={{ color: "#666", marginBottom: 28 }}>Add a new book to the library collection</p>
//       <div style={{ background: "#fff", borderRadius: 12, padding: 32, border: "1px solid #e8edf5", maxWidth: 760 }}>
//         <div style={{ marginBottom: 16 }}>
//           {label("Book Title", true)}
//           <input style={inputStyle} placeholder="e.g., The Great Gatsby" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
//         </div>
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
//           <div>{label("Author", true)}<input style={inputStyle} placeholder="Author name" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} /></div>
//           <div>{label("ISBN")}<input style={inputStyle} placeholder="978-0-000-00000-0" value={form.isbn} onChange={(e) => setForm({ ...form, isbn: e.target.value })} /></div>
//         </div>
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
//           <div>
//             {label("Genre", true)}
//             <select style={{ ...inputStyle, background: "#fff" }} value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })}>
//               <option value="">Select genre</option>
//               {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
//             </select>
//           </div>
//           <div>{label("Published Year")}<input style={inputStyle} type="number" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} /></div>
//         </div>
//         <div style={{ marginBottom: 16 }}>
//           {label("Total Copies")}
//           <input style={{ ...inputStyle, width: 200 }} type="number" min={1} value={form.copies} onChange={(e) => setForm({ ...form, copies: e.target.value })} />
//         </div>
//         <div style={{ marginBottom: 16 }}>
//           {label("Cover Color")}
//           <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//             {COVER_COLORS.map((c) => (
//               <div key={c} onClick={() => setForm({ ...form, color: c })} style={{ width: 36, height: 36, borderRadius: 8, background: c, cursor: "pointer", border: form.color === c ? "3px solid #3b5bdb" : "3px solid transparent" }} />
//             ))}
//           </div>
//         </div>
//         <div style={{ marginBottom: 24 }}>
//           {label("Description")}
//           <textarea style={{ ...inputStyle, height: 100, resize: "vertical" }} placeholder="Brief description of the book..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//         </div>
//         {error && <p style={{ color: "#e03131", marginBottom: 12 }}>{error}</p>}
//         <button onClick={handleSubmit} style={{ width: "100%", padding: 14, background: "#3b5bdb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>📚 Add Book to Library</button>
//       </div>
//     </div>
//   );
// }
import React, { useState, useRef } from "react";
import { apiAddBook, apiUploadFile } from "../../services/api";
import { COVER_COLORS, RESOURCE_TYPES } from "../../models/libraryModel";

export default function AddBookView() {
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({ title: "", author: "", isbn: "", year: "2026", copies: 1, color: COVER_COLORS[0], description: "", resourceType: "Books" });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!form.title.trim()) return setError("Book title is required.");
    if (!form.author.trim()) return setError("Author is required.");
    if (form.resourceType !== "Books" && !file) return setError("Please upload PDF for this resource type");
    setLoading(true);
    try {
      let uploadedUrl = null;
      if (file) {
        const formData = new FormData();
        formData.append("pdf", file);
        const uploadRes = await apiUploadFile(formData);
        uploadedUrl = uploadRes.url;
      }
      
      await apiAddBook({ ...form, copies: parseInt(form.copies), year: parseInt(form.year), pdfUrl: uploadedUrl });
      
      setForm({ title: "", author: "", isbn: "", year: "2026", copies: 1, color: COVER_COLORS[0], description: "", resourceType: "Books" });
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setError("");
      alert("Resource added successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = { width: "100%", padding: "11px 14px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" };
  const label = (text, req) => <label style={{ fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>{text} {req && <span style={{ color: "#e03131" }}>*</span>}</label>;

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Add New Book</h1>
      <p style={{ color: "#666", marginBottom: 28 }}>Add a new book to the library collection</p>
      <div style={{ background: "#fff", borderRadius: 12, padding: 32, border: "1px solid #e8edf5", maxWidth: 760 }}>
        <div style={{ marginBottom: 16 }}>{label("Book Title", true)}<input style={inputStyle} placeholder="e.g., The Great Gatsby" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>{label("Author", true)}<input style={inputStyle} placeholder="Author name" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} /></div>
          <div>{label("ISBN")}<input style={inputStyle} placeholder="978-0-000-00000-0" value={form.isbn} onChange={(e) => setForm({ ...form, isbn: e.target.value })} /></div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <div>{label("Resource Type")}
            <select style={{ ...inputStyle, background: "#fff" }} value={form.resourceType} onChange={(e) => setForm({ ...form, resourceType: e.target.value })}>
              {RESOURCE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          {label("Upload PDF", form.resourceType !== "Books")}
          <input type="file" accept="application/pdf" ref={fileInputRef} onChange={(e) => setFile(e.target.files[0])} style={{ ...inputStyle, background: "#f8f9ff" }} />
          {file && <div style={{ marginTop: 6, fontSize: 13, color: "#3b5bdb" }}>📎 {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</div>}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>{label("Published Year")}<input style={inputStyle} type="number" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} /></div>
          <div>{label("Total Copies")}<input style={{ ...inputStyle }} type="number" min={1} value={form.copies} onChange={(e) => setForm({ ...form, copies: e.target.value })} /></div>
        </div>
        <div style={{ marginBottom: 16 }}>
          {label("Cover Color")}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {COVER_COLORS.map((c) => <div key={c} onClick={() => setForm({ ...form, color: c })} style={{ width: 36, height: 36, borderRadius: 8, background: c, cursor: "pointer", border: form.color === c ? "3px solid #3b5bdb" : "3px solid transparent" }} />)}
          </div>
        </div>
        <div style={{ marginBottom: 24 }}>{label("Description")}<textarea style={{ ...inputStyle, height: 100, resize: "vertical" }} placeholder="Brief description..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        {error && <p style={{ color: "#e03131", marginBottom: 12 }}>{error}</p>}
        <button onClick={handleSubmit} disabled={loading} style={{ width: "100%", padding: 14, background: loading ? "#2a3f8a" : "#3b5bdb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "Adding..." : "📚 Add Book to Library"}
        </button>
      </div>
    </div>
  );
}
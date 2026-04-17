import React, { useState } from "react";

export default function ContactView() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const inputStyle = { width: "100%", padding: "10px 14px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ padding: 32, maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px", textAlign: "center" }}>Contact Us</h1>
      <p style={{ color: "#666", marginBottom: 28, textAlign: "center" }}>We're here to help with any questions or concerns</p>

      <div style={{ background: "#fff", borderRadius: 12, padding: 32, border: "1px solid #e8edf5", boxShadow: "0 2px 12px rgba(0,0,0,0.03)" }}>

        <div style={{ background: "#f8f9fb", borderRadius: 8, padding: 20, marginBottom: 24, fontSize: 14, color: "#444", lineHeight: "1.6", border: "1px solid #e8edf5" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div><strong style={{ color: "#222" }}>📞 Phone:</strong> <br />+91 9390983766</div>
            <div><strong style={{ color: "#222" }}>✉️ Email:</strong> <br />b23cs083@kitsw.ac.in</div>
            <div><strong style={{ color: "#222" }}>📍 Address:</strong> <br />KITSW Library</div>
            <div><strong style={{ color: "#222" }}>🕐 Hours:</strong> <br />Weekdays: 9:00 AM – 7:00 PM <br />Weekends: 9:00 AM – 4:00 PM</div>
          </div>
        </div>

        {/* <h3 style={{ margin: "0 0 20px", fontSize: 18, borderBottom: "1px solid #e8edf5", paddingBottom: 12 }}>Get in Touch</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>Full Name</label>
            <input style={inputStyle} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>Email</label>
            <input style={inputStyle} placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>Subject</label>
          <input style={inputStyle} placeholder="How can we help?" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>Message</label>
          <textarea style={{ ...inputStyle, height: 120, resize: "vertical" }} placeholder="Tell us more about your inquiry..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        </div> */}
        {/* <button onClick={() => alert("Message sent!")} style={{ width: "100%", padding: 14, background: "#3b5bdb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Send Message</button> */}
      </div>
    </div>
  );
}
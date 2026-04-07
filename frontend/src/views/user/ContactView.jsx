import React, { useState } from "react";

export default function ContactView() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const info = [
    { icon: "📞", label: "Phone", value: "+1 (555) 100-0000" },
    { icon: "✉️", label: "Email", value: "support@librarypro.com" },
    { icon: "📍", label: "Address", value: "123 Library Lane, Knowledge City, KN 10001" },
    { icon: "🕐", label: "Hours", value: "Mon–Fri: 9 AM – 8 PM\nSat–Sun: 10 AM – 6 PM" },
  ];

  const inputStyle = { width: "100%", padding: "10px 14px", border: "1px solid #dde3ee", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Contact Us</h1>
      <p style={{ color: "#666", marginBottom: 28 }}>We're here to help with any questions or concerns</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 24 }}>
        <div style={{ background: "#fff", borderRadius: 12, padding: 28, border: "1px solid #e8edf5" }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 18 }}>Get in Touch</h3>
          {info.map((i) => (
            <div key={i.label} style={{ display: "flex", gap: 14, marginBottom: 20 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "#eef2ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{i.icon}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{i.label}</div>
                <div style={{ color: "#666", fontSize: 13, whiteSpace: "pre-line" }}>{i.value}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: "#fff", borderRadius: 12, padding: 28, border: "1px solid #e8edf5" }}>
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
          </div>
          <button onClick={() => alert("Message sent!")} style={{ width: "100%", padding: 14, background: "#3b5bdb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Send Message</button>
        </div>
      </div>
    </div>
  );
}
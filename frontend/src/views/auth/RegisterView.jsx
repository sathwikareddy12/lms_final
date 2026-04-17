
import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { apiRegister } from "../../services/api";

export default function RegisterView({ onSwitch }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!form.name.trim()) return setError("Full name is required.");
    if (!form.email.trim()) return setError("Email is required.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    setLoading(true);
    setError("");
    try {
      const data = await apiRegister(form.name, form.email, form.password, form.phone);
      dispatch({ type: "LOGIN", payload: data });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = { width: "100%", padding: "12px 16px", background: "#1e2d4a", border: "1px solid #2a3f6e", borderRadius: 8, color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box" };
  const labelStyle = { color: "#ccd6f6", fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 };

  return (
    <div style={{ minHeight: "100vh", background: "url('/lms_pic1.jpg') center/cover no-repeat, linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)", backgroundBlendMode: "overlay", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 16px" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ width: 64, height: 64, background: "rgba(59, 91, 219, 0.8)", backdropFilter: "blur(10px)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>📚</div>
        <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, margin: 0, textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}>LibraFlow</h1>
        <p style={{ color: "#e2e8f0", margin: "8px 0 0", textShadow: "0 1px 2px rgba(0,0,0,0.4)" }}>Create your account</p>
      </div>
      <div style={{ background: "rgba(19, 29, 53, 0.6)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderRadius: 16, padding: 32, width: 420, border: "1px solid rgba(255, 255, 255, 0.2)", boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.5)" }}>
        <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 4px" }}>Register</h2>
        <p style={{ color: "#cbd5e1", fontSize: 13, margin: "0 0 24px" }}>Fill in the details below to get started</p>

        <div style={{ marginBottom: 16 }}>
          <label style={{ ...labelStyle, color: "#f8fafc" }}>Full Name</label>
          <input style={{ ...inputStyle, background: "rgba(30, 45, 74, 0.7)", border: "1px solid rgba(255, 255, 255, 0.15)" }} placeholder="e.g. Alice Johnson" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ ...labelStyle, color: "#f8fafc" }}>Email Address</label>
          <input style={{ ...inputStyle, background: "rgba(30, 45, 74, 0.7)", border: "1px solid rgba(255, 255, 255, 0.15)" }} placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ ...labelStyle, color: "#f8fafc" }}>Phone Number</label>
          <input style={{ ...inputStyle, background: "rgba(30, 45, 74, 0.7)", border: "1px solid rgba(255, 255, 255, 0.15)" }} placeholder="e.g. 555-0101" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ ...labelStyle, color: "#f8fafc" }}>Password</label>
          <div style={{ position: "relative" }}>
            <input style={{ ...inputStyle, background: "rgba(30, 45, 74, 0.7)", border: "1px solid rgba(255, 255, 255, 0.15)" }} type={showPass ? "text" : "password"} placeholder="Min. 6 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#cbd5e1", cursor: "pointer", fontSize: 16 }}>👁</button>
          </div>
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={{ ...labelStyle, color: "#f8fafc" }}>Confirm Password</label>
          <div style={{ position: "relative" }}>
            <input style={{ ...inputStyle, background: "rgba(30, 45, 74, 0.7)", border: "1px solid rgba(255, 255, 255, 0.15)" }} type={showConfirm ? "text" : "password"} placeholder="Re-enter your password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
            <button onClick={() => setShowConfirm(!showConfirm)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#cbd5e1", cursor: "pointer", fontSize: 16 }}>👁</button>
          </div>
        </div>
        {error && <p style={{ color: "#ff6b6b", fontSize: 13, marginBottom: 12, background: "rgba(42, 26, 26, 0.7)", backdropFilter: "blur(4px)", padding: "8px 12px", borderRadius: 6, border: "1px solid rgba(255,107,107,0.2)" }}>⚠️ {error}</p>}
        <button onClick={handleRegister} disabled={loading} style={{ width: "100%", padding: 14, background: loading ? "rgba(42, 63, 138, 0.8)" : "rgba(59, 91, 219, 0.9)", color: "#fff", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", marginBottom: 16, backdropFilter: "blur(4px)", transition: "0.2s" }}>
          {loading ? "Creating Account..." : "Create Account"}
        </button>
        <p style={{ textAlign: "center", color: "#e2e8f0", fontSize: 13, margin: 0 }}>
          Already have an account? <span onClick={onSwitch} style={{ color: "#74c0fc", cursor: "pointer", fontWeight: 600, textShadow: "0 1px 2px rgba(0,0,0,0.3)" }}>Sign in</span>
        </p>
      </div>
    </div>
  );
}
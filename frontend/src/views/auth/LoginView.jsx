
import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { apiLogin } from "../../services/api";

export default function LoginView({ onShowRegister }) {
  const { dispatch } = useApp();
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) return setError("Please fill all fields.");
    setLoading(true);
    setError("");
    try {
      const data = await apiLogin(email, password);
      if (role === "admin" && data.role !== "admin") return setError("You are not authorized as admin.");
      if (role === "user" && data.role === "admin") return setError("Please use the Admin login.");
      dispatch({ type: "LOGIN", payload: data });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = { width: "100%", padding: "12px 16px", background: "#1e2d4a", border: "1px solid #2a3f6e", borderRadius: 8, color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ minHeight: "100vh", background: "url('/lms_pic1.jpg') center/cover no-repeat, linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)", backgroundBlendMode: "overlay", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ width: 64, height: 64, background: "rgba(59, 91, 219, 0.8)", backdropFilter: "blur(10px)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>📚</div>
        <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, margin: 0, textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}>LibraFlow</h1>
        <p style={{ color: "#e2e8f0", margin: "8px 0 0", textShadow: "0 1px 2px rgba(0,0,0,0.4)" }}>Sign in to your account</p>
      </div>
      <div style={{ background: "rgba(19, 29, 53, 0.6)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderRadius: 16, padding: 32, width: 400, border: "1px solid rgba(255, 255, 255, 0.2)", boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.5)" }}>
        <div style={{ display: "flex", background: "rgba(26, 37, 64, 0.8)", borderRadius: 10, padding: 4, marginBottom: 24, border: "1px solid rgba(255, 255, 255, 0.05)" }}>
          {["user", "admin"].map((r) => (
            <button key={r} onClick={() => setRole(r)} style={{ flex: 1, padding: "10px", border: "none", borderRadius: 8, cursor: "pointer", background: role === r ? "#3b5bdb" : "transparent", color: role === r ? "#fff" : "#cbd5e1", fontWeight: role === r ? 600 : 400, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "0.2s" }}>
              {r === "user" ? "👤" : "🛡"} {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>
        <label style={{ color: "#f8fafc", fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>Email Address</label>
        <input style={{ ...inputStyle, background: "rgba(30, 45, 74, 0.7)", border: "1px solid rgba(255, 255, 255, 0.15)" }} placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label style={{ color: "#f8fafc", fontSize: 14, fontWeight: 500, display: "block", margin: "16px 0 6px" }}>Password</label>
        <div style={{ position: "relative" }}>
          <input style={{ ...inputStyle, background: "rgba(30, 45, 74, 0.7)", border: "1px solid rgba(255, 255, 255, 0.15)" }} type={showPass ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#cbd5e1", cursor: "pointer", fontSize: 16 }}>👁</button>
        </div>
        {error && <p style={{ color: "#ff6b6b", fontSize: 13, marginTop: 8, fontWeight: 500 }}>{error}</p>}
        <button onClick={handleLogin} disabled={loading} style={{ width: "100%", padding: 14, background: loading ? "rgba(42, 63, 138, 0.8)" : "rgba(59, 91, 219, 0.9)", color: "#fff", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", marginTop: 20, backdropFilter: "blur(4px)", transition: "0.2s" }}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
        {role === "user" && (
          <p style={{ textAlign: "center", color: "#e2e8f0", fontSize: 13, marginTop: 16 }}>
            Don't have an account? <span onClick={onShowRegister} style={{ color: "#74c0fc", cursor: "pointer", fontWeight: 600, textShadow: "0 1px 2px rgba(0,0,0,0.3)" }}>Register now</span>
          </p>
        )}
      </div>
    </div>
  );
}
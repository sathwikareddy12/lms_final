// // import React, { useState } from "react";

// // export default function RegisterView({ switchToLogin }) {
// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [confirmPassword, setConfirmPassword] = useState(""); // ✅ NEW
// //   const [showPass, setShowPass] = useState(false);
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");

// //   async function handleRegister() {
// //     setError("");
// //     setSuccess("");

// //     // ✅ VALIDATION
// //     if (password !== confirmPassword) {
// //       return setError("Passwords do not match");
// //     }

// //     try {
// //       const res = await fetch("http://localhost:5000/api/auth/register", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify({ name, email, password }),
// //       });

// //       const data = await res.json();

// //       if (!res.ok) {
// //         return setError(data.msg || "Registration failed");
// //       }

// //       setSuccess("Registration successful ✅");

// //       setTimeout(() => {
// //         switchToLogin();
// //       }, 1500);
// //     } catch (err) {
// //       setError("Server error");
// //     }
// //   }

// //   const inputStyle = {
// //     width: "100%",
// //     padding: "12px 16px",
// //     background: "#1e2d4a",
// //     border: "1px solid #2a3f6e",
// //     borderRadius: 8,
// //     color: "#fff",
// //     fontSize: 14,
// //     outline: "none",
// //     boxSizing: "border-box",
// //   };

// //   return (
// //     <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      
// //       {/* Header */}
// //       <div style={{ textAlign: "center", marginBottom: 32 }}>
// //         <div style={{ width: 64, height: 64, background: "#3b5bdb", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px" }}>📚</div>
// //         <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, margin: 0 }}>LibraryPro</h1>
// //         <p style={{ color: "#8899bb", margin: "8px 0 0" }}>Create your account</p>
// //       </div>

// //       {/* Card */}
// //       <div style={{ background: "#131d35", borderRadius: 16, padding: 32, width: 400, border: "1px solid #1e2d4a" }}>
        
// //         {/* Name */}
// //         <label style={{ color: "#ccd6f6", marginBottom: 6, display: "block" }}>Name</label>
// //         <input style={inputStyle} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />

// //         {/* Email */}
// //         <label style={{ color: "#ccd6f6", margin: "16px 0 6px", display: "block" }}>Email Address</label>
// //         <input style={inputStyle} placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />

// //         {/* Password */}
// //         <label style={{ color: "#ccd6f6", margin: "16px 0 6px", display: "block" }}>Password</label>
// //         <input style={inputStyle} type={showPass ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />

// //         {/* Confirm Password ✅ */}
// //         <label style={{ color: "#ccd6f6", margin: "16px 0 6px", display: "block" }}>Confirm Password</label>
// //         <input style={inputStyle} type={showPass ? "text" : "password"} placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />

// //         {/* Show password toggle */}
// //         <button onClick={() => setShowPass(!showPass)} style={{ marginTop: 10, background: "none", border: "none", color: "#8899bb", cursor: "pointer" }}>
// //           👁 Show/Hide Password
// //         </button>

// //         {/* Messages */}
// //         {error && <p style={{ color: "#e03131", fontSize: 13, marginTop: 8 }}>{error}</p>}
// //         {success && <p style={{ color: "#2f9e44", fontSize: 13, marginTop: 8 }}>{success}</p>}

// //         {/* Button */}
// //         <button onClick={handleRegister} style={{ width: "100%", padding: 14, background: "#3b5bdb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: "pointer", marginTop: 20 }}>
// //           Register
// //         </button>

// //         {/* Switch */}
// //         <p style={{ textAlign: "center", color: "#8899bb", fontSize: 13, marginTop: 16 }}>
// //           Already have an account?{" "}
// //           <span onClick={switchToLogin} style={{ color: "#4d7cfe", cursor: "pointer", fontWeight: 600 }}>
// //             Login
// //           </span>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }
// import React, { useState } from "react";

// export default function RegisterView({ onSwitch }) {
//   const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
//   const [showPass, setShowPass] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   function handleRegister() {
//     if (!form.name.trim()) return setError("Full name is required.");
//     if (!form.email.trim()) return setError("Email is required.");
//     if (!form.phone.trim()) return setError("Phone number is required.");
//     if (form.password.length < 6) return setError("Password must be at least 6 characters.");
//     if (form.password !== form.confirm) return setError("Passwords do not match.");
//     setError("");
//     setSuccess("Account created successfully! You can now sign in.");
//     setTimeout(() => onSwitch(), 2000);
//   }

//   const inputStyle = {
//     width: "100%",
//     padding: "12px 16px",
//     background: "#1e2d4a",
//     border: "1px solid #2a3f6e",
//     borderRadius: 8,
//     color: "#fff",
//     fontSize: 14,
//     outline: "none",
//     boxSizing: "border-box",
//   };

//   const labelStyle = {
//     color: "#ccd6f6",
//     fontSize: 14,
//     fontWeight: 500,
//     display: "block",
//     marginBottom: 6,
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//         padding: "40px 16px",
//       }}
//     >
//       {/* Logo */}
//       <div style={{ textAlign: "center", marginBottom: 32 }}>
//         <div
//           style={{
//             width: 64,
//             height: 64,
//             background: "#3b5bdb",
//             borderRadius: 16,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             fontSize: 28,
//             margin: "0 auto 16px",
//           }}
//         >
//           📚
//         </div>
//         <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, margin: 0 }}>LibraryPro</h1>
//         <p style={{ color: "#8899bb", margin: "8px 0 0" }}>Create your account</p>
//       </div>

//       {/* Card */}
//       <div
//         style={{
//           background: "#131d35",
//           borderRadius: 16,
//           padding: 32,
//           width: 420,
//           border: "1px solid #1e2d4a",
//         }}
//       >
//         <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 4px" }}>Register</h2>
//         <p style={{ color: "#8899bb", fontSize: 13, margin: "0 0 24px" }}>Fill in the details below to get started</p>

//         {/* Full Name */}
//         <div style={{ marginBottom: 16 }}>
//           <label style={labelStyle}>Full Name</label>
//           <input
//             style={inputStyle}
//             placeholder="e.g. Alice Johnson"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//           />
//         </div>

//         {/* Email */}
//         <div style={{ marginBottom: 16 }}>
//           <label style={labelStyle}>Email Address</label>
//           <input
//             style={inputStyle}
//             placeholder="your@email.com"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//           />
//         </div>

//         {/* Phone */}
//         <div style={{ marginBottom: 16 }}>
//           <label style={labelStyle}>Phone Number</label>
//           <input
//             style={inputStyle}
//             placeholder="e.g. 555-0101"
//             value={form.phone}
//             onChange={(e) => setForm({ ...form, phone: e.target.value })}
//           />
//         </div>

//         {/* Password */}
//         <div style={{ marginBottom: 16 }}>
//           <label style={labelStyle}>Password</label>
//           <div style={{ position: "relative" }}>
//             <input
//               style={inputStyle}
//               type={showPass ? "text" : "password"}
//               placeholder="Min. 6 characters"
//               value={form.password}
//               onChange={(e) => setForm({ ...form, password: e.target.value })}
//             />
//             <button
//               onClick={() => setShowPass(!showPass)}
//               style={{
//                 position: "absolute",
//                 right: 12,
//                 top: "50%",
//                 transform: "translateY(-50%)",
//                 background: "none",
//                 border: "none",
//                 color: "#8899bb",
//                 cursor: "pointer",
//                 fontSize: 16,
//               }}
//             >
//               👁
//             </button>
//           </div>
//         </div>

//         {/* Confirm Password */}
//         <div style={{ marginBottom: 20 }}>
//           <label style={labelStyle}>Confirm Password</label>
//           <div style={{ position: "relative" }}>
//             <input
//               style={inputStyle}
//               type={showConfirm ? "text" : "password"}
//               placeholder="Re-enter your password"
//               value={form.confirm}
//               onChange={(e) => setForm({ ...form, confirm: e.target.value })}
//             />
//             <button
//               onClick={() => setShowConfirm(!showConfirm)}
//               style={{
//                 position: "absolute",
//                 right: 12,
//                 top: "50%",
//                 transform: "translateY(-50%)",
//                 background: "none",
//                 border: "none",
//                 color: "#8899bb",
//                 cursor: "pointer",
//                 fontSize: 16,
//               }}
//             >
//               👁
//             </button>
//           </div>
//         </div>

//         {/* Error / Success */}
//         {error && (
//           <p style={{ color: "#e03131", fontSize: 13, marginBottom: 12, background: "#2a1a1a", padding: "8px 12px", borderRadius: 6 }}>
//             ⚠️ {error}
//           </p>
//         )}
//         {success && (
//           <p style={{ color: "#2d9348", fontSize: 13, marginBottom: 12, background: "#1a2a1a", padding: "8px 12px", borderRadius: 6 }}>
//             ✅ {success}
//           </p>
//         )}

//         {/* Submit */}
//         <button
//           onClick={handleRegister}
//           style={{
//             width: "100%",
//             padding: 14,
//             background: "#3b5bdb",
//             color: "#fff",
//             border: "none",
//             borderRadius: 8,
//             fontWeight: 700,
//             fontSize: 15,
//             cursor: "pointer",
//             marginBottom: 16,
//           }}
//         >
//           Create Account
//         </button>

//         {/* Switch to Login */}
//         <p style={{ textAlign: "center", color: "#8899bb", fontSize: 13, margin: 0 }}>
//           Already have an account?{" "}
//           <span
//             onClick={onSwitch}
//             style={{ color: "#4d7cfe", cursor: "pointer", fontWeight: 600 }}
//           >
//             Sign in
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }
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
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 16px" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ width: 64, height: 64, background: "#3b5bdb", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px" }}>📚</div>
        <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, margin: 0 }}>LibraryPro</h1>
        <p style={{ color: "#8899bb", margin: "8px 0 0" }}>Create your account</p>
      </div>
      <div style={{ background: "#131d35", borderRadius: 16, padding: 32, width: 420, border: "1px solid #1e2d4a" }}>
        <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 4px" }}>Register</h2>
        <p style={{ color: "#8899bb", fontSize: 13, margin: "0 0 24px" }}>Fill in the details below to get started</p>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Full Name</label>
          <input style={inputStyle} placeholder="e.g. Alice Johnson" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Email Address</label>
          <input style={inputStyle} placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Phone Number</label>
          <input style={inputStyle} placeholder="e.g. 555-0101" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Password</label>
          <div style={{ position: "relative" }}>
            <input style={inputStyle} type={showPass ? "text" : "password"} placeholder="Min. 6 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#8899bb", cursor: "pointer", fontSize: 16 }}>👁</button>
          </div>
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Confirm Password</label>
          <div style={{ position: "relative" }}>
            <input style={inputStyle} type={showConfirm ? "text" : "password"} placeholder="Re-enter your password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
            <button onClick={() => setShowConfirm(!showConfirm)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#8899bb", cursor: "pointer", fontSize: 16 }}>👁</button>
          </div>
        </div>
        {error && <p style={{ color: "#e03131", fontSize: 13, marginBottom: 12, background: "#2a1a1a", padding: "8px 12px", borderRadius: 6 }}>⚠️ {error}</p>}
        <button onClick={handleRegister} disabled={loading} style={{ width: "100%", padding: 14, background: loading ? "#2a3f8a" : "#3b5bdb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", marginBottom: 16 }}>
          {loading ? "Creating Account..." : "Create Account"}
        </button>
        <p style={{ textAlign: "center", color: "#8899bb", fontSize: 13, margin: 0 }}>
          Already have an account? <span onClick={onSwitch} style={{ color: "#4d7cfe", cursor: "pointer", fontWeight: 600 }}>Sign in</span>
        </p>
      </div>
    </div>
  );
}
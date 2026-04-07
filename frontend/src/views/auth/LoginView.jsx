// // // import React, { useState } from "react";
// // // import { useApp } from "../../context/AppContext";
// // // import { loginUser } from "../../controllers/authController";

// // // export default function LoginView() {
// // //   const { dispatch } = useApp();
// // //   const [role, setRole] = useState("user");
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [showPass, setShowPass] = useState(false);
// // //   const [error, setError] = useState("");

// // //   function handleLogin() {
// // //     const result = loginUser(email, password);
// // //     if (!result.success) return setError(result.message);
// // //     if (role === "admin" && !result.isAdmin) return setError("You are not authorized as admin.");
// // //     if (role === "user" && result.isAdmin) return setError("Please use the User login.");
// // //     dispatch({ type: "LOGIN", payload: { user: { name: result.user.name, email: result.user.email }, isAdmin: result.isAdmin } });
// // //   }

// // //   const inputStyle = { width: "100%", padding: "12px 16px", background: "#1e2d4a", border: "1px solid #2a3f6e", borderRadius: 8, color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box" };

// // //   return (
// // //     <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
// // //       <div style={{ textAlign: "center", marginBottom: 32 }}>
// // //         <div style={{ width: 64, height: 64, background: "#3b5bdb", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px" }}>📚</div>
// // //         <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, margin: 0 }}>LibraryPro</h1>
// // //         <p style={{ color: "#8899bb", margin: "8px 0 0" }}>Sign in to your account</p>
// // //       </div>

// // //       <div style={{ background: "#131d35", borderRadius: 16, padding: 32, width: 400, border: "1px solid #1e2d4a" }}>
// // //         <div style={{ display: "flex", background: "#1a2540", borderRadius: 10, padding: 4, marginBottom: 24 }}>
// // //           {["user", "admin"].map((r) => (
// // //             <button key={r} onClick={() => setRole(r)} style={{ flex: 1, padding: "10px", border: "none", borderRadius: 8, cursor: "pointer", background: role === r ? "#3b5bdb" : "transparent", color: role === r ? "#fff" : "#8899bb", fontWeight: role === r ? 600 : 400, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
// // //               {r === "user" ? "👤" : "🛡"} {r.charAt(0).toUpperCase() + r.slice(1)}
// // //             </button>
// // //           ))}
// // //         </div>

// // //         <label style={{ color: "#ccd6f6", fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>Email Address</label>
// // //         <input style={inputStyle} placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />

// // //         <label style={{ color: "#ccd6f6", fontSize: 14, fontWeight: 500, display: "block", margin: "16px 0 6px" }}>Password</label>
// // //         <div style={{ position: "relative" }}>
// // //           <input style={inputStyle} type={showPass ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
// // //           <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#8899bb", cursor: "pointer", fontSize: 16 }}>👁</button>
// // //         </div>

// // //         {error && <p style={{ color: "#e03131", fontSize: 13, marginTop: 8 }}>{error}</p>}

// // //         <button onClick={handleLogin} style={{ width: "100%", padding: 14, background: "#3b5bdb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: "pointer", marginTop: 20 }}>Sign In</button>

// // //         {role === "user" && (
// // //           <p style={{ textAlign: "center", color: "#8899bb", fontSize: 13, marginTop: 16 }}>
// // //             Don't have an account? <span style={{ color: "#4d7cfe", cursor: "pointer", fontWeight: 600 }}>Register now</span>
// // //           </p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }
// // // // import React, { useState } from "react";
// // // // import { useApp } from "../../context/AppContext";
// // // // import { loginUser } from "../../controllers/authController";

// // // // export default function LoginView({ switchToRegister }) {
// // // //   const { dispatch } = useApp();

// // // //   const [role, setRole] = useState("user");
// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [showPass, setShowPass] = useState(false);
// // // //   const [error, setError] = useState("");

// // // //   function handleLogin() {
// // // //     const result = loginUser(email, password);

// // // //     if (!result.success) return setError(result.message);
// // // //     if (role === "admin" && !result.isAdmin)
// // // //       return setError("You are not authorized as admin.");
// // // //     if (role === "user" && result.isAdmin)
// // // //       return setError("Please use the User login.");

// // // //     dispatch({
// // // //       type: "LOGIN",
// // // //       payload: {
// // // //         user: {
// // // //           name: result.user.name,
// // // //           email: result.user.email,
// // // //         },
// // // //         isAdmin: result.isAdmin,
// // // //       },
// // // //     });
// // // //   }

// // // //   const inputStyle = {
// // // //     width: "100%",
// // // //     padding: "12px 16px",
// // // //     background: "#1e2d4a",
// // // //     border: "1px solid #2a3f6e",
// // // //     borderRadius: 8,
// // // //     color: "#fff",
// // // //     fontSize: 14,
// // // //     outline: "none",
// // // //   };

// // // //   return (
// // // //     <div
// // // //       style={{
// // // //         minHeight: "100vh",
// // // //         background:
// // // //           "linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)",
// // // //         display: "flex",
// // // //         alignItems: "center",
// // // //         justifyContent: "center",
// // // //       }}
// // // //     >
// // // //       <div
// // // //         style={{
// // // //           background: "#131d35",
// // // //           borderRadius: 16,
// // // //           padding: 32,
// // // //           width: 400,
// // // //         }}
// // // //       >
// // // //         <h2 style={{ color: "#fff", textAlign: "center" }}>Login</h2>

// // // //         <input
// // // //           style={inputStyle}
// // // //           placeholder="Email"
// // // //           value={email}
// // // //           onChange={(e) => setEmail(e.target.value)}
// // // //         />

// // // //         <input
// // // //           style={{ ...inputStyle, marginTop: 10 }}
// // // //           type={showPass ? "text" : "password"}
// // // //           placeholder="Password"
// // // //           value={password}
// // // //           onChange={(e) => setPassword(e.target.value)}
// // // //         />

// // // //         <button
// // // //           onClick={() => setShowPass(!showPass)}
// // // //           style={{ marginTop: 10 }}
// // // //         >
// // // //           👁 Show/Hide
// // // //         </button>

// // // //         {error && (
// // // //           <p style={{ color: "red", fontSize: 13 }}>{error}</p>
// // // //         )}

// // // //         <button
// // // //           onClick={handleLogin}
// // // //           style={{
// // // //             width: "100%",
// // // //             marginTop: 20,
// // // //             padding: 12,
// // // //             background: "#3b5bdb",
// // // //             color: "#fff",
// // // //             border: "none",
// // // //             borderRadius: 8,
// // // //             cursor: "pointer",
// // // //           }}
// // // //         >
// // // //           Sign In
// // // //         </button>

// // // //         {/* 🔥 FIXED PART */}
// // // //         <p style={{ textAlign: "center", marginTop: 15, color: "#8899bb" }}>
// // // //           Don't have an account?{" "}
// // // //           <span
// // // //             onClick={switchToRegister}
// // // //             style={{
// // // //               color: "#4d7cfe",
// // // //               cursor: "pointer",
// // // //               fontWeight: 600,
// // // //             }}
// // // //           >
// // // //             Register now
// // // //           </span>
// // // //         </p>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }
// // import React, { useState } from "react";
// // import { useApp } from "../../context/AppContext";
// // import { loginUser } from "../../controllers/authController";

// // export default function LoginView({ switchToRegister }) {
// //   const { dispatch } = useApp();
// //   const [role, setRole] = useState("user");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [showPass, setShowPass] = useState(false);
// //   const [error, setError] = useState("");

// //   function handleLogin() {
// //     const result = loginUser(email, password);
// //     if (!result.success) return setError(result.message);
// //     if (role === "admin" && !result.isAdmin)
// //       return setError("You are not authorized as admin.");
// //     if (role === "user" && result.isAdmin)
// //       return setError("Please use the User login.");

// //     dispatch({
// //       type: "LOGIN",
// //       payload: {
// //         user: { name: result.user.name, email: result.user.email },
// //         isAdmin: result.isAdmin,
// //       },
// //     });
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
// //     <div
// //       style={{
// //         minHeight: "100vh",
// //         background:
// //           "linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)",
// //         display: "flex",
// //         flexDirection: "column",
// //         alignItems: "center",
// //         justifyContent: "center",
// //       }}
// //     >
// //       <div style={{ textAlign: "center", marginBottom: 32 }}>
// //         <div
// //           style={{
// //             width: 64,
// //             height: 64,
// //             background: "#3b5bdb",
// //             borderRadius: 16,
// //             display: "flex",
// //             alignItems: "center",
// //             justifyContent: "center",
// //             fontSize: 28,
// //             margin: "0 auto 16px",
// //           }}
// //         >
// //           📚
// //         </div>
// //         <h1
// //           style={{
// //             color: "#fff",
// //             fontSize: 28,
// //             fontWeight: 700,
// //             margin: 0,
// //           }}
// //         >
// //           LibraryPro
// //         </h1>
// //         <p style={{ color: "#8899bb", margin: "8px 0 0" }}>
// //           Sign in to your account
// //         </p>
// //       </div>

// //       <div
// //         style={{
// //           background: "#131d35",
// //           borderRadius: 16,
// //           padding: 32,
// //           width: 400,
// //           border: "1px solid #1e2d4a",
// //         }}
// //       >
// //         <div
// //           style={{
// //             display: "flex",
// //             background: "#1a2540",
// //             borderRadius: 10,
// //             padding: 4,
// //             marginBottom: 24,
// //           }}
// //         >
// //           {["user", "admin"].map((r) => (
// //             <button
// //               key={r}
// //               onClick={() => setRole(r)}
// //               style={{
// //                 flex: 1,
// //                 padding: "10px",
// //                 border: "none",
// //                 borderRadius: 8,
// //                 cursor: "pointer",
// //                 background: role === r ? "#3b5bdb" : "transparent",
// //                 color: role === r ? "#fff" : "#8899bb",
// //                 fontWeight: role === r ? 600 : 400,
// //                 fontSize: 14,
// //                 display: "flex",
// //                 alignItems: "center",
// //                 justifyContent: "center",
// //                 gap: 6,
// //               }}
// //             >
// //               {r === "user" ? "👤" : "🛡"}{" "}
// //               {r.charAt(0).toUpperCase() + r.slice(1)}
// //             </button>
// //           ))}
// //         </div>

// //         <label
// //           style={{
// //             color: "#ccd6f6",
// //             fontSize: 14,
// //             fontWeight: 500,
// //             display: "block",
// //             marginBottom: 6,
// //           }}
// //         >
// //           Email Address
// //         </label>
// //         <input
// //           style={inputStyle}
// //           placeholder="your@email.com"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //         />

// //         <label
// //           style={{
// //             color: "#ccd6f6",
// //             fontSize: 14,
// //             fontWeight: 500,
// //             display: "block",
// //             margin: "16px 0 6px",
// //           }}
// //         >
// //           Password
// //         </label>
// //         <div style={{ position: "relative" }}>
// //           <input
// //             style={inputStyle}
// //             type={showPass ? "text" : "password"}
// //             placeholder="••••••••"
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //           />
// //           <button
// //             onClick={() => setShowPass(!showPass)}
// //             style={{
// //               position: "absolute",
// //               right: 12,
// //               top: "50%",
// //               transform: "translateY(-50%)",
// //               background: "none",
// //               border: "none",
// //               color: "#8899bb",
// //               cursor: "pointer",
// //               fontSize: 16,
// //             }}
// //           >
// //             👁
// //           </button>
// //         </div>

// //         {error && (
// //           <p style={{ color: "#e03131", fontSize: 13, marginTop: 8 }}>
// //             {error}
// //           </p>
// //         )}

// //         <button
// //           onClick={handleLogin}
// //           style={{
// //             width: "100%",
// //             padding: 14,
// //             background: "#3b5bdb",
// //             color: "#fff",
// //             border: "none",
// //             borderRadius: 8,
// //             fontWeight: 700,
// //             fontSize: 15,
// //             cursor: "pointer",
// //             marginTop: 20,
// //           }}
// //         >
// //           Sign In
// //         </button>

// //         {/* ✅ ONLY FIX IS HERE */}
// //         {role === "user" && (
// //           <p
// //             style={{
// //               textAlign: "center",
// //               color: "#8899bb",
// //               fontSize: 13,
// //               marginTop: 16,
// //             }}
// //           >
// //             Don't have an account?{" "}
// //             <span
// //               onClick={switchToRegister}
// //               style={{
// //                 color: "#4d7cfe",
// //                 cursor: "pointer",
// //                 fontWeight: 600,
// //               }}
// //             >
// //               Register now
// //             </span>
// //           </p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }
// import React, { useState } from "react";
// import { useApp } from "../../context/AppContext";
// import { loginUser } from "../../controllers/authController";

// export default function LoginView({ onShowRegister }) {
//   const { dispatch } = useApp();
//   const [role, setRole] = useState("user");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPass, setShowPass] = useState(false);
//   const [error, setError] = useState("");

//   function handleLogin() {
//     const result = loginUser(email, password);
//     if (!result.success) return setError(result.message);
//     if (role === "admin" && !result.isAdmin) return setError("You are not authorized as admin.");
//     if (role === "user" && result.isAdmin) return setError("Please use the User login.");
//     dispatch({ type: "LOGIN", payload: { user: { name: result.user.name, email: result.user.email }, isAdmin: result.isAdmin } });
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

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//       }}
//     >
//       <div style={{ textAlign: "center", marginBottom: 32 }}>
//         <div
//           style={{
//             width: 64, height: 64, background: "#3b5bdb", borderRadius: 16,
//             display: "flex", alignItems: "center", justifyContent: "center",
//             fontSize: 28, margin: "0 auto 16px",
//           }}
//         >
//           📚
//         </div>
//         <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, margin: 0 }}>LibraryPro</h1>
//         <p style={{ color: "#8899bb", margin: "8px 0 0" }}>Sign in to your account</p>
//       </div>

//       <div
//         style={{
//           background: "#131d35", borderRadius: 16, padding: 32,
//           width: 400, border: "1px solid #1e2d4a",
//         }}
//       >
//         {/* Role Toggle */}
//         <div style={{ display: "flex", background: "#1a2540", borderRadius: 10, padding: 4, marginBottom: 24 }}>
//           {["user", "admin"].map((r) => (
//             <button
//               key={r}
//               onClick={() => setRole(r)}
//               style={{
//                 flex: 1, padding: "10px", border: "none", borderRadius: 8, cursor: "pointer",
//                 background: role === r ? "#3b5bdb" : "transparent",
//                 color: role === r ? "#fff" : "#8899bb",
//                 fontWeight: role === r ? 600 : 400,
//                 fontSize: 14,
//                 display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
//               }}
//             >
//               {r === "user" ? "👤" : "🛡"} {r.charAt(0).toUpperCase() + r.slice(1)}
//             </button>
//           ))}
//         </div>

//         <label style={{ color: "#ccd6f6", fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>
//           Email Address
//         </label>
//         <input
//           style={inputStyle}
//           placeholder="your@email.com"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <label style={{ color: "#ccd6f6", fontSize: 14, fontWeight: 500, display: "block", margin: "16px 0 6px" }}>
//           Password
//         </label>
//         <div style={{ position: "relative" }}>
//           <input
//             style={inputStyle}
//             type={showPass ? "text" : "password"}
//             placeholder="••••••••"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//           <button
//             onClick={() => setShowPass(!showPass)}
//             style={{
//               position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
//               background: "none", border: "none", color: "#8899bb", cursor: "pointer", fontSize: 16,
//             }}
//           >
//             👁
//           </button>
//         </div>

//         {error && <p style={{ color: "#e03131", fontSize: 13, marginTop: 8 }}>{error}</p>}

//         <button
//           onClick={handleLogin}
//           style={{
//             width: "100%", padding: 14, background: "#3b5bdb", color: "#fff",
//             border: "none", borderRadius: 8, fontWeight: 700, fontSize: 15,
//             cursor: "pointer", marginTop: 20,
//           }}
//         >
//           Sign In
//         </button>

//         {role === "user" && (
//           <p style={{ textAlign: "center", color: "#8899bb", fontSize: 13, marginTop: 16 }}>
//             Don't have an account?{" "}
//             <span
//               onClick={onShowRegister}
//               style={{ color: "#4d7cfe", cursor: "pointer", fontWeight: 600 }}
//             >
//               Register now
//             </span>
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }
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
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0f2c 0%, #0d1b4b 50%, #0a1628 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ width: 64, height: 64, background: "#3b5bdb", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px" }}>📚</div>
        <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, margin: 0 }}>LibraryPro</h1>
        <p style={{ color: "#8899bb", margin: "8px 0 0" }}>Sign in to your account</p>
      </div>
      <div style={{ background: "#131d35", borderRadius: 16, padding: 32, width: 400, border: "1px solid #1e2d4a" }}>
        <div style={{ display: "flex", background: "#1a2540", borderRadius: 10, padding: 4, marginBottom: 24 }}>
          {["user", "admin"].map((r) => (
            <button key={r} onClick={() => setRole(r)} style={{ flex: 1, padding: "10px", border: "none", borderRadius: 8, cursor: "pointer", background: role === r ? "#3b5bdb" : "transparent", color: role === r ? "#fff" : "#8899bb", fontWeight: role === r ? 600 : 400, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              {r === "user" ? "👤" : "🛡"} {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>
        <label style={{ color: "#ccd6f6", fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>Email Address</label>
        <input style={inputStyle} placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label style={{ color: "#ccd6f6", fontSize: 14, fontWeight: 500, display: "block", margin: "16px 0 6px" }}>Password</label>
        <div style={{ position: "relative" }}>
          <input style={inputStyle} type={showPass ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#8899bb", cursor: "pointer", fontSize: 16 }}>👁</button>
        </div>
        {error && <p style={{ color: "#e03131", fontSize: 13, marginTop: 8 }}>{error}</p>}
        <button onClick={handleLogin} disabled={loading} style={{ width: "100%", padding: 14, background: loading ? "#2a3f8a" : "#3b5bdb", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", marginTop: 20 }}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
        {role === "user" && (
          <p style={{ textAlign: "center", color: "#8899bb", fontSize: 13, marginTop: 16 }}>
            Don't have an account? <span onClick={onShowRegister} style={{ color: "#4d7cfe", cursor: "pointer", fontWeight: 600 }}>Register now</span>
          </p>
        )}
      </div>
    </div>
  );
}
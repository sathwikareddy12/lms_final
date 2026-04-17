// // import React, { useState } from "react";
// // import { useApp } from "./context/AppContext";
// // import LoginView from "./views/auth/LoginView";
// // import UserSidebar from "./components/UserSidebar";
// // import AdminSidebar from "./components/AdminSidebar";
// // import DashboardView from "./views/user/DashboardView";
// // import BrowseBooksView from "./views/user/BrowseBooksView";
// // import BorrowedBooksView from "./views/user/BorrowedBooksView";
// // import NotificationsView from "./views/user/NotificationsView";
// // import ContactView from "./views/user/ContactView";
// // import AdminDashboardView from "./views/admin/AdminDashboardView";
// // import AddBookView from "./views/admin/AddBookView";
// // import AllBooksView from "./views/admin/AllBooksView";
// // import AdminBorrowedBooksView from "./views/admin/BorrowedBooksView";
// // import AllUsersView from "./views/admin/AllUsersView";
// // import LateFeeView from "./views/admin/LateFeeView";

// // function UserApp() {
// //   const [page, setPage] = useState("dashboard");
// //   const pages = { dashboard: <DashboardView />, browse: <BrowseBooksView />, borrowed: <BorrowedBooksView />, notifications: <NotificationsView />, contact: <ContactView /> };
// //   return (
// //     <div style={{ display: "flex", minHeight: "100vh", background: "#f4f6fb" }}>
// //       <UserSidebar activePage={page} setActivePage={setPage} />
// //       <main style={{ flex: 1, overflowY: "auto" }}>{pages[page]}</main>
// //     </div>
// //   );
// // }

// // function AdminApp() {
// //   const [page, setPage] = useState("dashboard");
// //   const pages = { dashboard: <AdminDashboardView />, addbook: <AddBookView />, allbooks: <AllBooksView />, borrowed: <AdminBorrowedBooksView />, users: <AllUsersView />, latefee: <LateFeeView /> };
// //   return (
// //     <div style={{ display: "flex", minHeight: "100vh", background: "#f4f6fb" }}>
// //       <AdminSidebar activePage={page} setActivePage={setPage} />
// //       <main style={{ flex: 1, overflowY: "auto" }}>{pages[page]}</main>
// //     </div>
// //   );
// // }

// // export default function App() {
// //   const { state } = useApp();
// //   if (!state.currentUser) return <LoginView />;
// //   return state.isAdmin ? <AdminApp /> : <UserApp />;
// // }
// import React, { useState } from "react";
// import { useApp } from "./context/AppContext";

// import LoginView from "./views/auth/LoginView";
// import RegisterView from "./views/auth/RegisterView"; // make sure this file exists

// import UserSidebar from "./components/UserSidebar";
// import AdminSidebar from "./components/AdminSidebar";

// import DashboardView from "./views/user/DashboardView";
// import BrowseBooksView from "./views/user/BrowseBooksView";
// import BorrowedBooksView from "./views/user/BorrowedBooksView";
// import NotificationsView from "./views/user/NotificationsView";
// import ContactView from "./views/user/ContactView";

// import AdminDashboardView from "./views/admin/AdminDashboardView";
// import AddBookView from "./views/admin/AddBookView";
// import AllBooksView from "./views/admin/AllBooksView";
// import AdminBorrowedBooksView from "./views/admin/BorrowedBooksView";
// import AllUsersView from "./views/admin/AllUsersView";
// import LateFeeView from "./views/admin/LateFeeView";

// function UserApp() {
//   const [page, setPage] = useState("dashboard");

//   const pages = {
//     dashboard: <DashboardView />,
//     browse: <BrowseBooksView />,
//     borrowed: <BorrowedBooksView />,
//     notifications: <NotificationsView />,
//     contact: <ContactView />,
//   };

//   return (
//     <div style={{ display: "flex", minHeight: "100vh", background: "#f4f6fb" }}>
//       <UserSidebar activePage={page} setActivePage={setPage} />
//       <main style={{ flex: 1 }}>{pages[page]}</main>
//     </div>
//   );
// }

// function AdminApp() {
//   const [page, setPage] = useState("dashboard");

//   const pages = {
//     dashboard: <AdminDashboardView />,
//     addbook: <AddBookView />,
//     allbooks: <AllBooksView />,
//     borrowed: <AdminBorrowedBooksView />,
//     users: <AllUsersView />,
//     latefee: <LateFeeView />,
//   };

//   return (
//     <div style={{ display: "flex", minHeight: "100vh", background: "#f4f6fb" }}>
//       <AdminSidebar activePage={page} setActivePage={setPage} />
//       <main style={{ flex: 1 }}>{pages[page]}</main>
//     </div>
//   );
// }

// export default function App() {
//   const { state } = useApp();

//   // 🔥 THIS IS THE IMPORTANT PART
//   const [authPage, setAuthPage] = useState("login");

//   if (!state.currentUser) {
//     return authPage === "login" ? (
//       <LoginView switchToRegister={() => setAuthPage("register")} />
//     ) : (
//       <RegisterView switchToLogin={() => setAuthPage("login")} />
//     );
//   }

//   return state.isAdmin ? <AdminApp /> : <UserApp />;
// }
import React, { useState } from "react";
import { useApp } from "./context/AppContext";
import LoginView from "./views/auth/LoginView";
import RegisterView from "./views/auth/RegisterView";
import UserSidebar from "./components/UserSidebar";
import AdminSidebar from "./components/AdminSidebar";
import DashboardView from "./views/user/DashboardView";
import BrowseBooksView from "./views/user/BrowseBooksView";
import BorrowedBooksView from "./views/user/BorrowedBooksView";
import NotificationsView from "./views/user/NotificationsView";
import ContactView from "./views/user/ContactView";
import AdminDashboardView from "./views/admin/AdminDashboardView";
import AddBookView from "./views/admin/AddBookView";
import AllBooksView from "./views/admin/AllBooksView";
import AdminBorrowedBooksView from "./views/admin/BorrowedBooksView";
import AllUsersView from "./views/admin/AllUsersView";
import LateFeeView from "./views/admin/LateFeeView";
import AdminNotificationsView from "./views/admin/AdminNotificationsView";

function UserApp() {
  const [page, setPage] = useState("dashboard");
  const pages = {
    dashboard: <DashboardView />,
    browse: <BrowseBooksView />,
    borrowed: <BorrowedBooksView />,
    notifications: <NotificationsView />,
    contact: <ContactView />,
  };
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f4f6fb" }}>
      <UserSidebar activePage={page} setActivePage={setPage} />
      <main style={{ flex: 1, overflowY: "auto" }}>{pages[page]}</main>
    </div>
  );
}

function AdminApp() {
  const [page, setPage] = useState("dashboard");
  const pages = {
    dashboard: <AdminDashboardView />,
    notifications: <AdminNotificationsView />,
    addbook: <AddBookView />,
    allbooks: <AllBooksView />,
    borrowed: <AdminBorrowedBooksView />,
    users: <AllUsersView />,
    latefee: <LateFeeView />,
  };
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f4f6fb" }}>
      <AdminSidebar activePage={page} setActivePage={setPage} />
      <main style={{ flex: 1, overflowY: "auto" }}>{pages[page]}</main>
    </div>
  );
}

function AuthApp() {
  const [showRegister, setShowRegister] = useState(false);
  if (showRegister) {
    return <RegisterView onSwitch={() => setShowRegister(false)} />;
  }
  return <LoginView onShowRegister={() => setShowRegister(true)} />;
}

export default function App() {
  const { state } = useApp();
  if (!state.currentUser) return <AuthApp />;
  return state.isAdmin ? <AdminApp /> : <UserApp />;
}
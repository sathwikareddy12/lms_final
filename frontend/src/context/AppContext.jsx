// // import React, { createContext, useContext, useReducer } from "react";
// // import { initialState } from "../models/libraryModel";

// // const AppContext = createContext();

// // function reducer(state, action) {
// //   switch (action.type) {
// //     case "LOGIN":
// //       return { ...state, currentUser: action.payload.user, isAdmin: action.payload.isAdmin };
// //     case "LOGOUT":
// //       return { ...state, currentUser: null, isAdmin: false };
// //     case "ADD_BOOK":
// //       return { ...state, books: [...state.books, { ...action.payload, id: Date.now() }] };
// //     case "DELETE_BOOK":
// //       return { ...state, books: state.books.filter((b) => b.id !== action.payload) };
// //     case "UPDATE_BOOK":
// //       return { ...state, books: state.books.map((b) => b.id === action.payload.id ? action.payload : b) };
// //     case "BORROW_BOOK":
// //       return {
// //         ...state,
// //         borrowedBooks: [...state.borrowedBooks, action.payload],
// //         books: state.books.map((b) => b.id === action.payload.bookId ? { ...b, available: b.available - 1 } : b),
// //         notifications: [{ id: Date.now(), message: `You have successfully borrowed '${action.payload.bookTitle}'.`, date: "Apr 1, 2026", type: "info", isNew: true }, ...state.notifications],
// //       };
// //     case "RETURN_BOOK":
// //       return {
// //         ...state,
// //         borrowedBooks: state.borrowedBooks.map((b) => b.id === action.payload ? { ...b, status: "returned", returnedDate: "Apr 1, 2026" } : b),
// //         books: state.books.map((b) => {
// //           const loan = state.borrowedBooks.find((br) => br.id === action.payload);
// //           return loan && b.id === loan.bookId ? { ...b, available: b.available + 1 } : b;
// //         }),
// //       };
// //     case "DISMISS_NOTIFICATION":
// //       return { ...state, notifications: state.notifications.filter((n) => n.id !== action.payload) };
// //     case "MARK_ALL_READ":
// //       return { ...state, notifications: state.notifications.map((n) => ({ ...n, isNew: false })) };
// //     default:
// //       return state;
// //   }
// // }

// // export function AppProvider({ children }) {
// //   const [state, dispatch] = useReducer(reducer, initialState);
// //   return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
// // }

// // export function useApp() {
// //   return useContext(AppContext);
// // }
// import React, { createContext, useContext, useReducer, useEffect } from "react";
// import { apiGetMe } from "../services/api";

// const AppContext = createContext();

// const initialState = {
//   currentUser: null,
//   isAdmin: false,
//   loading: true,
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case "LOGIN":
//       localStorage.setItem("token", action.payload.token);
//       return { ...state, currentUser: action.payload, isAdmin: action.payload.role === "admin", loading: false };
//     case "LOGOUT":
//       localStorage.removeItem("token");
//       return { ...state, currentUser: null, isAdmin: false, loading: false };
//     case "SET_USER":
//       return { ...state, currentUser: action.payload, isAdmin: action.payload.role === "admin", loading: false };
//     case "SET_LOADING":
//       return { ...state, loading: action.payload };
//     default:
//       return state;
//   }
// }

// export function AppProvider({ children }) {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) { dispatch({ type: "SET_LOADING", payload: false }); return; }
//     apiGetMe()
//       .then((user) => dispatch({ type: "SET_USER", payload: user }))
//       .catch(() => { localStorage.removeItem("token"); dispatch({ type: "SET_LOADING", payload: false }); });
//   }, []);

//   return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
// }

// export function useApp() {
//   return useContext(AppContext);
// }
import React, { createContext, useContext, useReducer, useEffect } from "react";
import { apiGetMe, apiGetNotifications, apiGetAdminNotifications } from "../services/api";

const AppContext = createContext();

const initialState = {
  currentUser: null,
  isAdmin: false,
  loading: true,
  notifications: [], // ✅ FIXED - was missing, caused the crash
};

function reducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      localStorage.setItem("token", action.payload.token);
      return { ...state, currentUser: action.payload, isAdmin: action.payload.role === "admin" || action.payload.role === "superadmin", loading: false };
    case "LOGOUT":
      localStorage.removeItem("token");
      return { ...state, currentUser: null, isAdmin: false, loading: false, notifications: [] };
    case "SET_USER":
      return { ...state, currentUser: action.payload, isAdmin: action.payload.role === "admin" || action.payload.role === "superadmin", loading: false };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_NOTIFICATIONS":
      return { ...state, notifications: action.payload };
    case "MARK_NOTIFICATIONS_READ":
      return { ...state, notifications: state.notifications.map(n => ({ ...n, isRead: true })) };
    case "DISMISS_NOTIFICATION":
      return { ...state, notifications: state.notifications.filter(n => n._id !== action.payload) };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { dispatch({ type: "SET_LOADING", payload: false }); return; }
    apiGetMe()
      .then((user) => {
        dispatch({ type: "SET_USER", payload: user });
        if (user.role === "user") {
          apiGetNotifications().then(n => dispatch({ type: "SET_NOTIFICATIONS", payload: n })).catch(console.error);
        } else {
          apiGetAdminNotifications().then(n => dispatch({ type: "SET_NOTIFICATIONS", payload: n })).catch(console.error);
        }
      })
      .catch(() => { localStorage.removeItem("token"); dispatch({ type: "SET_LOADING", payload: false }); });
  }, []);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
// const BASE = "http://localhost:5000/api";

// function getToken() {
//   return localStorage.getItem("token");
// }

// function headers() {
//   return {
//     "Content-Type": "application/json",
//     Authorization: `Bearer ${getToken()}`,
//   };
// }

// async function request(method, path, body) {
//   const res = await fetch(`${BASE}${path}`, {
//     method,
//     headers: headers(),
//     body: body ? JSON.stringify(body) : undefined,
//   });
//   const data = await res.json();
//   if (!res.ok) throw new Error(data.message || "Something went wrong");
//   return data;
// }

// // Auth
// export const apiLogin = (email, password) => request("POST", "/auth/login", { email, password });
// export const apiRegister = (name, email, password, phone) => request("POST", "/auth/register", { name, email, password, phone });
// export const apiGetMe = () => request("GET", "/auth/me");

// // Books
// export const apiGetBooks = (search = "", genre = "") => request("GET", `/books?search=${search}&genre=${genre}`);
// export const apiAddBook = (book) => request("POST", "/books", book);
// export const apiUpdateBook = (id, book) => request("PUT", `/books/${id}`, book);
// export const apiDeleteBook = (id) => request("DELETE", `/books/${id}`);

// // Borrow
// export const apiGetMyBorrows = () => request("GET", "/borrow/my");
// export const apiBorrowBook = (bookId) => request("POST", `/borrow/${bookId}`);
// export const apiReturnBook = (recordId) => request("PUT", `/borrow/return/${recordId}`);
// export const apiGetAllBorrows = (status = "All") => request("GET", `/borrow/all?status=${status}`);

// // Admin
// export const apiGetStats = () => request("GET", "/admin/stats");
// export const apiGetAllUsers = () => request("GET", "/admin/users");
// export const apiGetLateFees = () => request("GET", "/admin/latefees");
const BASE = import.meta.env.VITE_API_URL;

function getToken() {
  return localStorage.getItem("token");
}

function headers() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  };
}

async function request(method, path, body, isFormData = false) {
  const reqHeaders = isFormData ? { Authorization: `Bearer ${getToken()}` } : headers();
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: reqHeaders,
    body: isFormData ? body : (body ? JSON.stringify(body) : undefined),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// Auth
export const apiLogin = (email, password) => request("POST", "/auth/login", { email, password });
export const apiRegister = (name, email, password, phone) => request("POST", "/auth/register", { name, email, password, phone });
export const apiGetMe = () => request("GET", "/auth/me");

// Books
export const apiGetBooks = (search = "", resourceTypes = []) => {
  const resourceTypeParam = resourceTypes.length > 0 ? `&resourceTypes=${resourceTypes.join(",")}` : "";
  return request("GET", `/books?search=${search}${resourceTypeParam}`);
};
export const apiAddBook = (book) => request("POST", "/books", book);
export const apiUpdateBook = (id, book) => request("PUT", `/books/${id}`, book);
export const apiDeleteBook = (id) => request("DELETE", `/books/${id}`);

// Borrow
export const apiGetMyBorrows = () => request("GET", "/borrow/my");
export const apiBorrowBook = (bookId) => request("POST", `/borrow/${bookId}`);
export const apiReturnBook = (recordId) => request("PUT", `/borrow/return/${recordId}`);
export const apiGetAllBorrows = (status = "All") => request("GET", `/borrow/all?status=${status}`);

// Admin
export const apiGetStats = () => request("GET", "/admin/stats");
export const apiGetAllUsers = () => request("GET", "/admin/users");
export const apiGetLateFees = () => request("GET", "/admin/latefees");

// Notifications
export const apiGetNotifications = () => request("GET", "/notifications");
export const apiMarkAllRead = () => request("PUT", "/notifications/readAll");
export const apiDismissNotification = (id) => request("DELETE", `/notifications/${id}`);

// Admin - Additions
export const apiGetAdminNotifications = () => request("GET", "/notifications/admin");
export const apiResolveBorrowRequest = (id, action) => request("POST", `/notifications/admin/resolve/${id}`, { action });

// Upload
export const apiUploadFile = (formData) => request("POST", "/upload", formData, true);

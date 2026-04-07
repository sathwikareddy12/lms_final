import { USERS_AUTH } from "../models/libraryModel";

export function loginUser(email, password) {
  const found = USERS_AUTH.find((u) => u.email === email && u.password === password);
  if (!found) return { success: false, message: "Invalid email or password." };
  return {
    success: true,
    user: { name: found.name, email: found.email },
    isAdmin: found.role === "admin",
  };
}
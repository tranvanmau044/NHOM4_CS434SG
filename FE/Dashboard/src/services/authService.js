import { api } from "./api";

/**
 * Login — stores token in localStorage on success.
 */
export async function login(username, password) {
  const data = await api.post("/api/auth/login", { username, password });
  if (data.token) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
  }
  return data;
}

/**
 * Register a new account.
 */
export async function register(fullName, username, email, password, role = "student") {
  const data = await api.post("/api/auth/register", { fullName, username, email, password, role });
  if (data.token) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
  }
  return data;
}

/**
 * Fetch current logged-in user profile.
 */
export async function getMe() {
  return api.get("/api/auth/me");
}

/**
 * Logout — clear local storage.
 */
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

/**
 * Get stored user from localStorage (no network call).
 */
export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

/**
 * Check if user is currently logged in.
 */
export function isLoggedIn() {
  return !!localStorage.getItem("token");
}

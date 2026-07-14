const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

/**
 * Central fetch wrapper — handles JSON, auth header, and error normalization.
 * @param {string} endpoint  - e.g. "/api/dashboard"
 * @param {object} options   - fetch options (method, body, headers…)
 */
async function request(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    const message = data?.message || `HTTP error ${response.status}`;
    throw new Error(message);
  }

  return data;
}

export const api = {
  get:    (endpoint, opts = {}) => request(endpoint, { ...opts, method: "GET" }),
  post:   (endpoint, body, opts = {}) => request(endpoint, { ...opts, method: "POST",   body: JSON.stringify(body) }),
  put:    (endpoint, body, opts = {}) => request(endpoint, { ...opts, method: "PUT",    body: JSON.stringify(body) }),
  delete: (endpoint, opts = {}) => request(endpoint, { ...opts, method: "DELETE" }),
};

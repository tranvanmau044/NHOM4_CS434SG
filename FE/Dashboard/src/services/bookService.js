import { api } from "./api";

export async function getBookStats() {
  const res = await api.get("/api/books/stats");
  return res.data.data || res.data;
}

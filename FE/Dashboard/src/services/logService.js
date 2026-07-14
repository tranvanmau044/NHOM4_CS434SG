import { api } from "./api";

/**
 * GET /api/logs
 * @param {object} params - { page, size, type, search, date }
 * Returns: { content, currentPage, totalItems, totalPages }
 */
export async function getLogs({ page = 1, size = 8, type = "", search = "", date = "" } = {}) {
  const query = new URLSearchParams();
  query.set("page",   page);
  query.set("size",   size);
  if (type)   query.set("type",   type);
  if (search) query.set("search", search);
  if (date)   query.set("date",   date);

  const res = await api.get(`/api/logs?${query.toString()}`);
  return res.data.data || res.data;
}

/**
 * GET /api/logs/:id
 */
export async function getLogById(id) {
  const res = await api.get(`/api/logs/${id}`);
  return res.data.data || res.data;
}

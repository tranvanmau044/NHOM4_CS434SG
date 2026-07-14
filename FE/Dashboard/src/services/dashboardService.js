import { api } from "./api";

/**
 * GET /api/dashboard
 * Returns: totalBooks, activeBorrowers, overdue, newMembers, reservedBooks,
 *          todaysTransactions, genreDistribution, outOfStock, recentLogs
 */
export async function getDashboardSummary() {
  const res = await api.get("/api/dashboard");
  return res.data.data || res.data;
}

/**
 * GET /api/dashboard/chart
 * Returns: { labels, borrows, returns }
 */
export async function getDashboardChart() {
  const res = await api.get("/api/dashboard/chart");
  return res.data.data || res.data;
}

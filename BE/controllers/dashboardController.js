const dashboardService = require('../services/dashboardService');

// ─── GET /api/dashboard ───────────────────────────────────────────────────────
exports.getSummary = async (req, res) => {
  const data = await dashboardService.getSummary();
  return res.json({ success: true, data });
};

// ─── GET /api/dashboard/chart ─────────────────────────────────────────────────
exports.getChart = async (req, res) => {
  const data = await dashboardService.getChart();
  return res.json({ success: true, data });
};
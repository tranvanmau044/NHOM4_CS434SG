const logService = require('../services/logService');

// ─── GET /api/logs ────────────────────────────────────────────────────────────
exports.getLogs = async (req, res) => {
  const page   = Math.max(1, parseInt(req.query.page)  || 1);
  const size   = Math.max(1, parseInt(req.query.size)  || 8);
  const type   = req.query.type   || "";
  const search = (req.query.search || "").trim();
  const date   = req.query.date   || "";

  const data = await logService.getLogs(page, size, type, search, date);
  return res.json({ success: true, data });
};

// ─── GET /api/logs/:id ────────────────────────────────────────────────────────
exports.getLogById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const data = await logService.getLogById(id);
    if (!data) return res.status(404).json({ success: false, message: "Không tìm thấy bản ghi" });
    return res.json({ success: true, data });
  } catch (err) {
    if (err.message === "Không tìm thấy bản ghi") {
      return res.status(404).json({ success: false, message: "Không tìm thấy bản ghi" });
    }
    return res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};

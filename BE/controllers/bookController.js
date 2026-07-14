const bookService = require('../services/bookService');

// ─── GET /api/books ───────────────────────────────────────────────────────────
exports.getBooks = async (req, res) => {
  const search = (req.query.search || "").trim();
  const genre  = req.query.genre  || "";

  const data = await bookService.getBooks(search, genre);
  return res.json({ success: true, data });
};

// ─── GET /api/books/out-of-stock ─────────────────────────────────────────────
exports.getOutOfStock = async (req, res) => {
  const data = await bookService.getOutOfStock();
  return res.json({ success: true, data });
};

// ─── GET /api/books/stats ─────────────────────────────────────────────────────
exports.getBookStats = async (req, res) => {
  try {
    const data = await bookService.getBookStats();
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Lỗi truy vấn thống kê sách" });
  }
};

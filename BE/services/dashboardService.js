const db = require("../config/db");
const { MOCK_STATS, MOCK_CHART, GENRE_DIST, OUT_OF_STOCK, MOCK_LOGS } = require("../utils/mockData");
require("dotenv").config();

const useDB = () => process.env.USE_DB === "true" && db !== null;

exports.getSummary = async () => {
  try {
    if (!useDB()) {
      return {
        ...MOCK_STATS, genreDistribution: GENRE_DIST,
        outOfStock: OUT_OF_STOCK, recentLogs: MOCK_LOGS.slice(0, 4),
      };
    }

    const [
      [totalBooksRows],
      [activeBorrowersRows],
      [overdueRows],
      [newMembersRows],
      [reservedRows],
      [todaysTxnRows],
      [recentLogsRows],
      [genreRows],
      [outOfStockRows],
    ] = await Promise.all([
      db.query("SELECT COUNT(*) AS v FROM books"),
      db.query("SELECT COUNT(DISTINCT actor_name) AS v FROM system_logs WHERE log_type = 'borrow' AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)"),
      db.query("SELECT COUNT(*) AS v FROM system_logs WHERE log_type = 'return' AND status = 'fine'"),
      db.query("SELECT COUNT(*) AS v FROM system_logs WHERE log_type = 'register' AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)"),
      db.query("SELECT COUNT(*) AS v FROM reservations WHERE status = 'pending'"),
      db.query("SELECT COUNT(*) AS v FROM system_logs WHERE DATE(created_at) = CURDATE()"),
      db.query(`
        SELECT log_type AS type, actor_name AS name,
               entity_id_vi AS entityIdVi, entity_id_en AS entityIdEn,
               details_vi AS detailsVi, details_en AS detailsEn,
               details_sub AS detailsSubVi, details_sub AS detailsSubEn,
               status,
               DATE_FORMAT(created_at,'%H:%i:%s') AS time,
               DATE_FORMAT(created_at,'%d/%m/%Y')  AS date,
               CASE log_type
                 WHEN 'borrow'   THEN 'Mượn sách'
                 WHEN 'return'   THEN 'Trả sách'
                 WHEN 'update'   THEN 'Cập nhật kho'
                 WHEN 'register' THEN 'Đăng ký mới'
               END AS typeNameVi,
               CASE log_type
                 WHEN 'borrow'   THEN 'Borrow book'
                 WHEN 'return'   THEN 'Return book'
                 WHEN 'update'   THEN 'Update inventory'
                 WHEN 'register' THEN 'New registration'
               END AS typeNameEn
        FROM system_logs
        ORDER BY created_at DESC
        LIMIT 4
      `),
      db.query(`
        SELECT g.slug, g.name_vi AS nameVi, g.name_en AS nameEn,
               ROUND(COUNT(b.id) * 100.0 / (SELECT COUNT(*) FROM books), 0) AS percent
        FROM genres g LEFT JOIN books b ON b.genre_id = g.id
        GROUP BY g.id
        ORDER BY percent DESC
      `),
      db.query(`
        SELECT title_vi AS titleVi, title_en AS titleEn, isbn
        FROM books WHERE stock_count = 0
        ORDER BY title_vi
      `),
    ]);

    return {
      totalBooks:        totalBooksRows[0]?.v || 0,
      activeBorrowers:   activeBorrowersRows[0]?.v || 0,
      overdue:           overdueRows[0]?.v || 0,
      newMembers:        newMembersRows[0]?.v || 0,
      reservedBooks:     reservedRows[0]?.v || 0,
      todaysTransactions: todaysTxnRows[0]?.v || 0,
      recentLogs:        recentLogsRows,
      genreDistribution: genreRows,
      outOfStock:        outOfStockRows,
    };
  } catch (err) {
    console.error("getSummary DB error:", err.message, "— falling back to mock");
    return {
      ...MOCK_STATS, genreDistribution: GENRE_DIST,
      outOfStock: OUT_OF_STOCK, recentLogs: MOCK_LOGS.slice(0, 4),
    };
  }
};

exports.getChart = async () => {
  try {
    if (!useDB()) return MOCK_CHART;

    const [rows] = await db.query(`
      SELECT
        DATE_FORMAT(created_at, '%b') AS label,
        MONTH(created_at)              AS monthNum,
        SUM(log_type = 'borrow')       AS borrows,
        SUM(log_type = 'return')       AS returns
      FROM system_logs
      WHERE YEAR(created_at) = 2026
        AND MONTH(created_at) BETWEEN 1 AND 6
      GROUP BY MONTH(created_at), DATE_FORMAT(created_at, '%b')
      ORDER BY monthNum
    `);

    // Ensure we always have data for months 1 to 6
    const borrows = Array(6).fill(0);
    const returns = Array(6).fill(0);
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

    rows.forEach(r => {
      const idx = r.monthNum - 1; // 1-based to 0-based
      if (idx >= 0 && idx < 6) {
        borrows[idx] = Number(r.borrows) || 0;
        returns[idx] = Number(r.returns) || 0;
      }
    });

    return {
      labels,
      borrows,
      returns,
    };
  } catch (err) {
    console.error("getChart DB error:", err.message, "— mock fallback");
    return MOCK_CHART;
  }
};

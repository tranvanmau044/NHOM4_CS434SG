const db = require("../config/db");
const { MOCK_LOGS } = require("../utils/mockData");
require("dotenv").config();

const useDB = () => process.env.USE_DB === "true" && db !== null;

exports.getLogs = async (page, size, type, search, date) => {
  try {
    if (!useDB()) {
      // Mock filter
      let filtered = MOCK_LOGS;
      if (type)   filtered = filtered.filter(r => r.type === type);
      if (date)   filtered = filtered.filter(r => r.date === date);
      if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(r =>
          r.name.toLowerCase().includes(q) ||
          r.detailsVi.toLowerCase().includes(q) ||
          r.entityIdVi.toLowerCase().includes(q)
        );
      }
      const totalItems = filtered.length;
      const totalPages = Math.ceil(totalItems / size) || 1;
      return {
        content: filtered.slice((page-1)*size, page*size),
        currentPage: page, totalItems, totalPages,
      };
    }

    // ── DB query ──────────────────────────────────────────────────────────────
    const conditions = [];
    const params     = [];

    if (type) {
      conditions.push("log_type = ?");
      params.push(type);
    }
    if (search) {
      conditions.push("(actor_name LIKE ? OR details_vi LIKE ? OR details_en LIKE ? OR entity_id_vi LIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like, like);
    }
    if (date) {
      conditions.push("DATE_FORMAT(created_at,'%d/%m/%Y') = ?");
      params.push(date);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const [[countRow]] = await db.query(
      `SELECT COUNT(*) AS total FROM system_logs ${where}`, params
    );
    const totalItems = countRow.total;
    const totalPages = Math.ceil(totalItems / size) || 1;
    const offset     = (page - 1) * size;

    const [rows] = await db.query(`
      SELECT
        id,
        log_type           AS type,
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
        END AS typeNameEn,
        actor_name      AS name,
        entity_id_vi    AS entityIdVi,
        entity_id_en    AS entityIdEn,
        details_vi      AS detailsVi,
        details_en      AS detailsEn,
        details_sub     AS detailsSubVi,
        details_sub     AS detailsSubEn,
        status,
        DATE_FORMAT(created_at,'%H:%i:%s') AS time,
        DATE_FORMAT(created_at,'%d/%m/%Y') AS date
      FROM system_logs ${where}
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `, [...params, size, offset]);

    return { content: rows, currentPage: page, totalItems, totalPages };

  } catch (err) {
    console.error("getLogs DB error:", err.message, "— mock fallback");
    // Fallback về mock
    const content = MOCK_LOGS.slice((page-1)*size, page*size);
    return {
      content, currentPage: page,
      totalItems: MOCK_LOGS.length,
      totalPages:  Math.ceil(MOCK_LOGS.length / size),
    };
  }
};

exports.getLogById = async (id) => {
  try {
    if (!useDB()) {
      const log = MOCK_LOGS.find(r => r.id === id);
      return log || null;
    }

    const [[log]] = await db.query(`
      SELECT
        id, log_type AS type,
        actor_name AS name, entity_id_vi AS entityIdVi, entity_id_en AS entityIdEn,
        details_vi AS detailsVi, details_en AS detailsEn,
        details_sub AS detailsSubVi, details_sub AS detailsSubEn,
        status,
        DATE_FORMAT(created_at,'%H:%i:%s') AS time,
        DATE_FORMAT(created_at,'%d/%m/%Y') AS date
      FROM system_logs WHERE id = ?
    `, [id]);

    return log || null;
  } catch (err) {
    console.error("getLogById error:", err);
    throw err;
  }
};

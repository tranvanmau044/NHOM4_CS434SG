const db = require("../config/db");
const { BOOKS, OUT_OF_STOCK } = require("../utils/mockData");
require("dotenv").config();

const useDB = () => process.env.USE_DB === "true" && db !== null;

exports.getBooks = async (search, genre) => {
  try {
    if (!useDB()) {
      let list = BOOKS.map((b, i) => ({ id: i+1, ...b }));
      if (genre)  list = list.filter(b => b.genre === genre);
      if (search) {
        const q = search.toLowerCase();
        list = list.filter(b =>
          b.vi.toLowerCase().includes(q) ||
          b.en.toLowerCase().includes(q) ||
          b.isbn.includes(q)
        );
      }
      return list;
    }

    const conditions = [];
    const params     = [];
    if (genre)  { conditions.push("g.slug = ?");  params.push(genre); }
    if (search) {
      conditions.push("(b.title_vi LIKE ? OR b.title_en LIKE ? OR b.isbn LIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const [rows] = await db.query(`
      SELECT b.id, b.title_vi, b.title_en, b.isbn,
             b.stock_count, b.total_count,
             g.slug AS genre, g.name_vi, g.name_en
      FROM books b LEFT JOIN genres g ON b.genre_id = g.id
      ${where}
      ORDER BY b.title_vi
    `, params);

    return rows;
  } catch (err) {
    console.error("getBooks error:", err.message);
    return BOOKS.map((b,i) => ({ id: i+1, ...b }));
  }
};

exports.getOutOfStock = async () => {
  try {
    if (!useDB()) return OUT_OF_STOCK;

    const [rows] = await db.query(`
      SELECT title_vi AS titleVi, title_en AS titleEn, isbn
      FROM books WHERE stock_count = 0
      ORDER BY title_vi
    `);
    return rows;
  } catch (err) {
    console.error("getOutOfStock error:", err.message);
    return OUT_OF_STOCK;
  }
};

exports.getBookStats = async () => {
  try {
    if (!useDB()) {
      // Mock fallback đơn giản
      return {
        totalBooks: 0,
        byGenre: [],
        outOfStock: OUT_OF_STOCK,
      };
    }

    const [
      [totalRows],
      [byGenreRows],
      [outOfStockRows],
    ] = await Promise.all([
      // Tổng số sách
      db.query("SELECT COUNT(*) AS total FROM books"),

      // Phân loại theo thể loại
      db.query(`
        SELECT
          g.name_vi   AS nameVi,
          g.name_en   AS nameEn,
          COUNT(b.id) AS count,
          SUM(b.stock_count)  AS inStock,
          SUM(b.total_count)  AS total
        FROM genres g
        LEFT JOIN books b ON b.genre_id = g.id
        GROUP BY g.id, g.name_vi, g.name_en
        ORDER BY count DESC
      `),

      // Sách hết hàng
      db.query(`
        SELECT title_vi AS titleVi, title_en AS titleEn, isbn
        FROM books
        WHERE stock_count = 0
        ORDER BY title_vi
      `),
    ]);

    return {
      totalBooks: totalRows[0]?.total || 0,
      byGenre:    byGenreRows.map(r => ({
        nameVi:  r.nameVi,
        nameEn:  r.nameEn,
        count:   Number(r.count)   || 0,
        inStock: Number(r.inStock) || 0,
        total:   Number(r.total)   || 0,
      })),
      outOfStock: outOfStockRows,
    };
  } catch (err) {
    console.error("getBookStats error:", err.message);
    throw err;
  }
};

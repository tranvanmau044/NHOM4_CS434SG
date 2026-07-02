const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { userId, bookId } = req.body;

  const sql = `
    INSERT INTO borrow_history
    (user_id, book_id, borrow_date, due_date, status)
    VALUES
    (?, ?, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 14 DAY), 'Borrowed')
  `;

  db.query(sql, [userId, bookId], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      success: true,
      message: "Borrow Success"
    });
  });
});

module.exports = router;
const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/:userId", (req, res) => {
    const userId = req.params.userId;

    const sql = `
        SELECT 
            bh.id,
            b.title,
            b.author,
            bh.borrow_date,
            bh.due_date,
            bh.return_date,
            bh.status
        FROM borrow_history bh
        JOIN books b ON bh.book_id = b.id
        WHERE bh.user_id = ?
    `;

    db.query(sql, [userId], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
});

module.exports = router;
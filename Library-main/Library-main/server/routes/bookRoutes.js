const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/search", (req, res) => {
    const keyword = req.query.keyword || "";

    const sql = `
        SELECT *
        FROM books
        WHERE title LIKE ?
        OR author LIKE ?
        OR isbn LIKE ?
        OR category LIKE ?
    `;

    const search = `%${keyword}%`;

    db.query(sql, [search, search, search, search], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err
            });
        }

        res.json(result);
    });
});

module.exports = router;
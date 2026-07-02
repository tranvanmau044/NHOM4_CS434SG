const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

    db.query(sql, [username, password], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err
            });
        }

        if (result.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Sai tài khoản hoặc mật khẩu"
            });
        }

        res.json({
            success: true,
            message: "Đăng nhập thành công",
            user: result[0]
        });
    });
});

module.exports = router;
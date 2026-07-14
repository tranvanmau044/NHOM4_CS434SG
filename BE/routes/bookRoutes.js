const express = require("express");
const router  = express.Router();
const bookController = require("../controllers/bookController");

router.get("/",             bookController.getBooks);
router.get("/stats",        bookController.getBookStats);   // GET /api/books/stats
router.get("/out-of-stock", bookController.getOutOfStock);

module.exports = router;

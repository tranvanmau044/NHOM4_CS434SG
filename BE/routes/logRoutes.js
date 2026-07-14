const express = require("express");
const router  = express.Router();
const logController = require("../controllers/logController");

router.get("/",    logController.getLogs);
router.get("/:id", logController.getLogById);

module.exports = router;

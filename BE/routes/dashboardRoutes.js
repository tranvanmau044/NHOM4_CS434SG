const express = require("express");
const router  = express.Router();
const dashboardController = require("../controllers/dashboardController");

router.get("/",       dashboardController.getSummary);
router.get("/chart",  dashboardController.getChart);

module.exports = router;
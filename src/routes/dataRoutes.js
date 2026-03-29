const express = require("express");
const { getAllData } = require("../controllers/dataController");

const router = express.Router();

// API endpoint for frontend
router.get("/data", getAllData);

module.exports = router;

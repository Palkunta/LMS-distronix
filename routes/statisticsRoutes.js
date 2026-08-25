const express = require('express');

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const statisticsController = require("../controllers/statisticsController");

const router = express.Router() ;

router.get("/", authMiddleware, authorizeRoles("Librarian") , statisticsController.getStatistics);

module.exports = router ;
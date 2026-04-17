const express = require("express");
const router = express.Router();
const { getStats, getAllUsers, getLateFees } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/stats", protect, adminOnly, getStats);
router.get("/users", protect, adminOnly, getAllUsers);
router.get("/latefees", protect, adminOnly, getLateFees);


module.exports = router;
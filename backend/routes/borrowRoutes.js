const express = require("express");
const router = express.Router();
const { getMyBorrows, borrowBook, returnBook, getAllBorrows } = require("../controllers/borrowController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/my", protect, getMyBorrows);
router.post("/:bookId", protect, borrowBook);
router.put("/return/:recordId", protect, adminOnly, returnBook);
router.get("/all", protect, adminOnly, getAllBorrows);

module.exports = router;
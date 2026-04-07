const express = require("express");
const router = express.Router();
const { getAllBooks, addBook, updateBook, deleteBook } = require("../controllers/bookController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", protect, getAllBooks);
router.post("/", protect, adminOnly, addBook);
router.put("/:id", protect, adminOnly, updateBook);
router.delete("/:id", protect, adminOnly, deleteBook);

module.exports = router;
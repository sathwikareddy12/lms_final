const Book = require("../models/Book");

// GET /api/books
const getAllBooks = async (req, res) => {
  try {
    const { search, resourceTypes } = req.query;
    let query = {};
    if (search) query.$or = [{ title: new RegExp(search, "i") }, { author: new RegExp(search, "i") }];
    if (resourceTypes) {
      const typesArray = resourceTypes.split(",").map(t => t.trim());
      if (typesArray.length > 0) query.resourceType = { $in: typesArray };
    }
    const books = await Book.find(query);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/books  (admin)
const addBook = async (req, res) => {
  try {
    const { title, author, isbn, year, copies, color, description, resourceType, pdfUrl } = req.body;
    if (!title || !author) return res.status(400).json({ message: "Title and author are required" });
    const book = await Book.create({ title, author, isbn, year, copies, available: copies, color, description, resourceType: resourceType || "Books", pdfUrl });
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/books/:id  (admin)
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/books/:id  (admin)
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllBooks, addBook, updateBook, deleteBook };
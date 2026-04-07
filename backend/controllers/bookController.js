const Book = require("../models/Book");

// GET /api/books
const getAllBooks = async (req, res) => {
  try {
    const { search, genre } = req.query;
    let query = {};
    if (search) query.$or = [{ title: new RegExp(search, "i") }, { author: new RegExp(search, "i") }];
    if (genre && genre !== "All") query.genre = genre;
    const books = await Book.find(query);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/books  (admin)
const addBook = async (req, res) => {
  try {
    const { title, author, isbn, genre, year, copies, color, description } = req.body;
    if (!title || !author || !genre) return res.status(400).json({ message: "Title, author and genre are required" });
    const book = await Book.create({ title, author, isbn, genre, year, copies, available: copies, color, description });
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
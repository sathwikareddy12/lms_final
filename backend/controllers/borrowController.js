const BorrowRecord = require("../models/BorrowRecord");
const Book = require("../models/Book");
const Notification = require("../models/Notification");

const FEE_PER_DAY = 2.0;

// auto-update overdue status
const refreshStatuses = async () => {
  const now = new Date();
  await BorrowRecord.updateMany(
    { status: "borrowed", dueDate: { $lt: now } },
    { status: "overdue" }
  );
};

// compute fee
const computeFee = (dueDate, returnedDate) => {
  const due = new Date(dueDate);
  const ret = returnedDate ? new Date(returnedDate) : new Date();
  if (ret <= due) return 0;
  const days = Math.ceil((ret - due) / (1000 * 60 * 60 * 24));
  return parseFloat((days * FEE_PER_DAY).toFixed(2));
};

// GET /api/borrow/my  (user)
const getMyBorrows = async (req, res) => {
  try {
    await refreshStatuses();
    const records = await BorrowRecord.find({ user: req.user._id })
      .populate("book")
      .sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/borrow/:bookId  (user)
const borrowBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.available < 1) return res.status(400).json({ message: "No copies available" });

    const already = await BorrowRecord.findOne({ book: book._id, user: req.user._id, status: { $in: ["pending", "borrowed", "overdue"] } });
    if (already) return res.status(400).json({ message: "You already have or requested this book" });

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const record = await BorrowRecord.create({ book: book._id, user: req.user._id, dueDate, status: "pending" });
    // book.available -= 1; /* Decremented only when accepted */

    const populated = await record.populate("book");
    
    await Notification.create({
      user: req.user._id,
      type: "borrow_request",
      status: "Pending",
      message: `User '${req.user.name}' requested to borrow '${book.title}'.`,
      recordId: record._id,
    });

    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/borrow/return/:recordId  (user or admin)
const returnBook = async (req, res) => {
  try {
    const record = await BorrowRecord.findById(req.params.recordId).populate("book");
    if (!record) return res.status(404).json({ message: "Record not found" });
    if (record.status === "returned") return res.status(400).json({ message: "Already returned" });

    record.returnedDate = new Date();
    record.status = "returned";
    record.fee = computeFee(record.dueDate, record.returnedDate);
    await record.save();

    await Book.findByIdAndUpdate(record.book._id, { $inc: { available: 1 } });

    res.json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/borrow/all  (admin)
const getAllBorrows = async (req, res) => {
  try {
    await refreshStatuses();
    const { status } = req.query;
    let query = {};
    if (status && status !== "All") query.status = status.toLowerCase();
    const records = await BorrowRecord.find(query)
      .populate("book")
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMyBorrows, borrowBook, returnBook, getAllBorrows };
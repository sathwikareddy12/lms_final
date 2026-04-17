const User = require("../models/User");
const Book = require("../models/Book");
const BorrowRecord = require("../models/BorrowRecord");

// GET /api/admin/stats
const getStats = async (req, res) => {
  try {
    const books = await Book.find();
    const totalBooks = books.reduce((s, b) => s + b.copies, 0);
    const currentlyBorrowed = await BorrowRecord.countDocuments({ status: { $in: ["borrowed", "overdue"] } });
    const returned = await BorrowRecord.countDocuments({ status: "returned" });
    const overdue = await BorrowRecord.countDocuments({ status: "overdue" });
    const totalMembers = await User.countDocuments({ role: "user" });
    const feeAgg = await BorrowRecord.aggregate([{ $group: { _id: null, total: { $sum: "$fee" } } }]);
    const totalFees = feeAgg[0]?.total || 0;
    res.json({ totalBooks, currentlyBorrowed, returned, overdue, totalMembers, totalFees });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password");
    const result = await Promise.all(
      users.map(async (u) => {
        const borrows = await BorrowRecord.find({ user: u._id });
        return {
          ...u.toObject(),
          active: borrows.filter((b) => b.status === "borrowed" || b.status === "overdue").length,
          overdue: borrows.filter((b) => b.status === "overdue").length,
          returned: borrows.filter((b) => b.status === "returned").length,
          fees: borrows.reduce((s, b) => s + b.fee, 0),
        };
      })
    );
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/latefees
const getLateFees = async (req, res) => {
  try {
    const records = await BorrowRecord.find({ fee: { $gt: 0 } })
      .populate("book", "title")
      .populate("user", "name")
      .sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = { getStats, getAllUsers, getLateFees };
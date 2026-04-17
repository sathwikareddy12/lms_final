const Notification = require("../models/Notification");
const BorrowRecord = require("../models/BorrowRecord");

// GET /api/notifications
const getNotifications = async (req, res) => {
  try {
    const userId = req.user._id;

    // Refresh dynamically: find active borrows
    const activeBorrows = await BorrowRecord.find({ user: userId, status: { $in: ["borrowed", "overdue"] } }).populate("book");
    
    for (const record of activeBorrows) {
      const now = new Date();
      const due = new Date(record.dueDate);
      const daysUntilDue = Math.ceil((due - now) / (1000 * 60 * 60 * 24));

      if (record.status === "overdue" || daysUntilDue < 0) {
        // create overdue notification if not exists
        const exists = await Notification.findOne({ user: userId, type: "overdue", recordId: record._id });
        if (!exists) {
          await Notification.create({
            user: userId,
            type: "overdue",
            message: `Overdue Alert: '${record.book.title}' is overdue. Please return it immediately.`,
            recordId: record._id,
          });
        }
      } else if (daysUntilDue >= 0 && daysUntilDue <= 3) {
        // create reminder notification if not exists
        const exists = await Notification.findOne({ user: userId, type: "reminder", recordId: record._id });
        if (!exists) {
          await Notification.create({
            user: userId,
            type: "reminder",
            message: `Reminder: '${record.book.title}' is due in ${daysUntilDue} day(s). Please return it on time to avoid penalties.`,
            recordId: record._id,
          });
        }
      }
    }

    const notifications = await Notification.find({ user: userId }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const markAllRead = async (req, res) => {
  try {
    await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
    res.json({ message: "All notifications marked as read." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const dismissNotification = async (req, res) => {
  try {
    await Notification.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: "Notification dismissed." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAdminNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ type: "borrow_request" })
      .populate("user", "name email")
      .populate({
        path: "recordId",
        populate: { path: "book" }
      })
      .sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const resolveBorrowRequest = async (req, res) => {
  try {
    const { action } = req.body; // "accept" or "reject"
    const notification = await Notification.findById(req.params.id).populate("recordId");
    if (!notification) return res.status(404).json({ message: "Notification not found" });
    if (notification.type !== "borrow_request") return res.status(400).json({ message: "Not a borrow request" });
    if (notification.status !== "Pending") return res.status(400).json({ message: "Already processed" });

    const record = notification.recordId;
    if (!record) return res.status(404).json({ message: "Borrow record missing" });
    
    if (action === "accept") {
      const book = await require('../models/Book').findById(record.book);
      if (book.available < 1) return res.status(400).json({ message: "No copies available left" });
      
      book.available -= 1;
      await book.save();
      
      record.status = "borrowed";
      await record.save();
      
      notification.status = "Accepted";
      await notification.save();
      
      // Optionally notify user
      await Notification.create({
        user: notification.user,
        type: "borrowed",
        message: `Your borrow request for '${book.title}' was accepted.`,
        recordId: record._id
      });
      res.json({ message: "Borrow request accepted.", notification });
    } else if (action === "reject") {
      record.status = "rejected";
      await record.save();
      
      notification.status = "Rejected";
      await notification.save();
      res.json({ message: "Borrow request rejected.", notification });
    } else {
      res.status(400).json({ message: "Invalid action" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getNotifications, markAllRead, dismissNotification, getAdminNotifications, resolveBorrowRequest };

const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["borrowed", "reminder", "overdue", "borrow_request"], required: true },
    status: { type: String, enum: ["Pending", "Accepted", "Rejected", "None"], default: "None" },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    recordId: { type: mongoose.Schema.Types.ObjectId, ref: "BorrowRecord", default: null }, // Link to borrow record if applicable
  },
  { timestamps: true }
);

module.exports = mongoose.models.Notification || mongoose.model("Notification", notificationSchema);

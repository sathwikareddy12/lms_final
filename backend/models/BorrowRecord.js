// const mongoose = require("mongoose");

// const borrowRecordSchema = new mongoose.Schema(
//   {
//     book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
//     user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     borrowedDate: { type: Date, default: Date.now },
//     dueDate: { type: Date, required: true },
//     returnedDate: { type: Date, default: null },
//     status: { type: String, enum: ["borrowed", "overdue", "returned"], default: "borrowed" },
//     fee: { type: Number, default: 0 },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("BorrowRecord", borrowRecordSchema);
const mongoose = require("mongoose");

const borrowRecordSchema = new mongoose.Schema(
  {
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    borrowedDate: { type: Date, default: Date.now },
    dueDate: { type: Date, required: true },
    returnedDate: { type: Date, default: null },
    status: { type: String, enum: ["pending", "borrowed", "overdue", "returned", "rejected"], default: "pending" },
    fee: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.models.BorrowRecord || mongoose.model("BorrowRecord", borrowRecordSchema);
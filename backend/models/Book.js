// const mongoose = require("mongoose");

// const bookSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true, trim: true },
//     author: { type: String, required: true, trim: true },
//     isbn: { type: String, default: "" },

//     year: { type: Number, required: true },
//     copies: { type: Number, required: true, default: 1 },
//     available: { type: Number, required: true, default: 1 },
//     color: { type: String, default: "#4a90d9" },
//     description: { type: String, default: "" },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Book", bookSchema);
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    isbn: { type: String, default: "" },

    year: { type: Number, required: true },
    copies: { type: Number, required: true, default: 1 },
    available: { type: Number, required: true, default: 1 },
    resourceType: { type: String, default: "Books" },
    pdfUrl: { type: String, default: null },
    color: { type: String, default: "#4a90d9" },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Book || mongoose.model("Book", bookSchema);
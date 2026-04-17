// // const express = require("express");
// // const dotenv = require("dotenv");
// // const cors = require("cors");
// // const connectDB = require("./config/db");

// // dotenv.config();
// // connectDB();

// // const app = express();
// // app.use(cors({ origin: "http://localhost:3000", credentials: true }));
// // app.use(express.json());

// // app.use("/api/auth", require("./routes/authRoutes"));
// // app.use("/api/books", require("./routes/bookRoutes"));
// // app.use("/api/borrow", require("./routes/borrowRoutes"));
// // app.use("/api/admin", require("./routes/adminRoutes"));

// // app.get("/", (req, res) => res.send("LibraryPro API Running"));

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// const express = require("express");
// const dotenv = require("dotenv");
// const cors = require("cors");
// const connectDB = require("./config/db");

// dotenv.config();
// connectDB();

// const app = express();

// app.use(cors({ origin: "http://localhost:3000", credentials: true }));
// app.use(express.json());

// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/books", require("./routes/bookRoutes"));
// app.use("/api/borrow", require("./routes/borrowRoutes"));
// app.use("/api/admin", require("./routes/adminRoutes"));

// app.get("/", (req, res) => res.send("LibraryPro API Running"));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// Fix CORS - allow all origins during development
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/borrow", require("./routes/borrowRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/upload", require("./routes/uploadRoutes"));

const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => res.send("LibraryPro API Running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
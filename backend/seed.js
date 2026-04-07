const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const User = require("./models/User");
const Book = require("./models/Book");

const books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic Fiction", year: 1925, copies: 5, available: 5, color: "#4a90d9", description: "A story of the mysteriously wealthy Jay Gatsby." },
  { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic Fiction", year: 1960, copies: 4, available: 4, color: "#e07b39", description: "A gripping tale of racial injustice." },
  { title: "1984", author: "George Orwell", genre: "Dystopian Fiction", year: 1949, copies: 6, available: 6, color: "#2d6a4f", description: "A dystopian novel about a totalitarian society." },
  { title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", year: 1813, copies: 3, available: 3, color: "#c77dff", description: "A romantic novel following Elizabeth Bennet." },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "Coming-of-Age", year: 1951, copies: 4, available: 4, color: "#8B6914", description: "The story of Holden Caulfield." },
  { title: "Brave New World", author: "Aldous Huxley", genre: "Dystopian Fiction", year: 1932, copies: 3, available: 3, color: "#7B2FBE", description: "A futuristic world controlled by technology." },
  { title: "The Alchemist", author: "Paulo Coelho", genre: "Adventure", year: 1988, copies: 5, available: 5, color: "#B8860B", description: "A mystical story about following your dreams." },
  { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", genre: "Fantasy", year: 1997, copies: 5, available: 5, color: "#8B0000", description: "A young wizard's magical education." },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1954, copies: 4, available: 4, color: "#556B2F", description: "An epic adventure through Middle Earth." },
  { title: "Dune", author: "Frank Herbert", genre: "Science Fiction", year: 1965, copies: 3, available: 3, color: "#CD853F", description: "A science fiction epic set in a desert world." },
  { title: "The Silent Patient", author: "Alex Michaelides", genre: "Thriller", year: 2019, copies: 4, available: 4, color: "#2F4F4F", description: "A woman shoots her husband and never speaks again." },
  { title: "Gone Girl", author: "Gillian Flynn", genre: "Thriller", year: 2012, copies: 3, available: 3, color: "#8B4513", description: "On their anniversary, Nick's wife disappears." },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected...");

    // Clear existing data
    await User.deleteMany({});
    await Book.deleteMany({});
    console.log("Cleared existing data...");

    // Create admin user
    await User.create({
      name: "Admin User",
      email: "admin@library.com",
      password: "admin123",
      role: "admin",
    });

    // Create normal users
    await User.create({
      name: "Alice Johnson",
      email: "alice@example.com",
      password: "password123",
      phone: "555-0101",
      role: "user",
    });

    await User.create({
      name: "Bob Smith",
      email: "bob@example.com",
      password: "password123",
      phone: "555-0102",
      role: "user",
    });

    // Create books
    await Book.insertMany(books);

    console.log("✅ Seeded successfully!");
    console.log("----------------------------");
    console.log("Admin  → admin@library.com / admin123");
    console.log("User   → alice@example.com / password123");
    console.log("----------------------------");
    process.exit();
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    process.exit(1);
  }
}

seed();
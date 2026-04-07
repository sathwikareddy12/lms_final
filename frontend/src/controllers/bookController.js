export function getBooksForUser(books, borrowedBooks, userId) {
  const userBorrowedIds = borrowedBooks
    .filter((b) => b.userId === userId && b.status !== "returned")
    .map((b) => b.bookId);
  return books.map((book) => ({
    ...book,
    alreadyBorrowed: userBorrowedIds.includes(book.id),
  }));
}

export function filterBooks(books, search, genre) {
  return books.filter((b) => {
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre === "All" || b.genre === genre;
    return matchSearch && matchGenre;
  });
}

export function createBorrowRecord(book, userId, userName) {
  const borrowed = new Date("2026-03-31");
  const due = new Date(borrowed);
  due.setDate(due.getDate() + 14);
  return {
    id: Date.now(),
    bookId: book.id,
    bookTitle: book.title,
    author: book.author,
    color: book.color,
    userId,
    userName,
    borrowedDate: borrowed.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    dueDate: due.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    status: "borrowed",
    daysLeft: 14,
    fee: 0,
  };
}

export function validateNewBook(book) {
  if (!book.title.trim()) return "Book title is required.";
  if (!book.author.trim()) return "Author is required.";
  if (!book.genre) return "Genre is required.";
  return null;
}
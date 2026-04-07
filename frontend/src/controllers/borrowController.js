export function getUserBorrows(borrowedBooks, userId) {
  return borrowedBooks.filter((b) => b.userId === userId);
}

export function getAdminBorrows(borrowedBooks, filter) {
  if (filter === "All") return borrowedBooks;
  if (filter === "Borrowed") return borrowedBooks.filter((b) => b.status === "borrowed");
  if (filter === "Overdue") return borrowedBooks.filter((b) => b.status === "overdue");
  if (filter === "Returned") return borrowedBooks.filter((b) => b.status === "returned");
  return borrowedBooks;
}

export function getUserStats(borrowedBooks, userId) {
  const userBooks = borrowedBooks.filter((b) => b.userId === userId);
  const borrowed = userBooks.filter((b) => b.status === "borrowed").length;
  const returned = userBooks.filter((b) => b.status === "returned").length;
  const overdue = userBooks.filter((b) => b.status === "overdue").length;
  const totalFees = userBooks.reduce((sum, b) => sum + (b.fee || 0), 0);
  return { borrowed: borrowed + overdue, returned, overdue, totalFees };
}

export function getAdminStats(books, borrowedBooks, users) {
  return {
    totalBooks: books.reduce((s, b) => s + b.copies, 0),
    currentlyBorrowed: borrowedBooks.filter((b) => b.status === "borrowed" || b.status === "overdue").length,
    returned: borrowedBooks.filter((b) => b.status === "returned").length,
    overdue: borrowedBooks.filter((b) => b.status === "overdue").length,
    totalMembers: users.length,
    totalFees: borrowedBooks.reduce((s, b) => s + (b.fee || 0), 0),
  };
}
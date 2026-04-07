export function getUserStats(borrowedBooks, userId) {
  const userBooks = borrowedBooks.filter((b) => b.userId === userId);
  return {
    active: userBooks.filter((b) => b.status === "borrowed" || b.status === "overdue").length,
    overdue: userBooks.filter((b) => b.status === "overdue").length,
    returned: userBooks.filter((b) => b.status === "returned").length,
    fees: userBooks.reduce((s, b) => s + (b.fee || 0), 0),
  };
}

export function getLateFees(borrowedBooks) {
  return borrowedBooks.filter((b) => b.fee > 0).map((b) => ({
    book: b.bookTitle,
    user: b.userName,
    dueDate: b.dueDate,
    returned: b.returnedDate || "Not yet",
    status: b.returnedDate ? "Paid" : "Pending",
    fee: b.fee,
  }));
}

export function getLateFeeStats(lateFees) {
  const total = lateFees.reduce((s, f) => s + f.fee, 0);
  const collected = lateFees.filter((f) => f.status === "Paid").reduce((s, f) => s + f.fee, 0);
  const pending = total - collected;
  return { total, collected, pending };
}
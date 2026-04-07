// export const initialState = {
//   currentUser: null,
//   isAdmin: false,
//   books: [
//     { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic Fiction", year: 1925, copies: 5, available: 3, color: "#4a90d9", description: "A story of the mysteriously wealthy Jay Gatsby and his lov..." },
//     { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic Fiction", year: 1960, copies: 4, available: 2, color: "#e07b39", description: "A gripping, heart-wrenching, and wholly remarkable tale of..." },
//     { id: 3, title: "1984", author: "George Orwell", genre: "Dystopian Fiction", year: 1949, copies: 6, available: 4, color: "#2d6a4f", description: "A dystopian social science fiction novel about a totalitarian..." },
//     { id: 4, title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", year: 1813, copies: 3, available: 1, color: "#c77dff", description: "A romantic novel following the character development of..." },
//     { id: 5, title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "Coming-of-Age", year: 1951, copies: 4, available: 4, color: "#8B6914", description: "The story of Holden Caulfield and his cynical journey..." },
//     { id: 6, title: "Brave New World", author: "Aldous Huxley", genre: "Dystopian Fiction", year: 1932, copies: 3, available: 2, color: "#7B2FBE", description: "A futuristic world where society is controlled by technology..." },
//     { id: 7, title: "The Alchemist", author: "Paulo Coelho", genre: "Adventure", year: 1988, copies: 5, available: 3, color: "#B8860B", description: "A mystical story about following your dreams..." },
//     { id: 8, title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", genre: "Fantasy", year: 1997, copies: 5, available: 2, color: "#8B0000", description: "The story of a young wizard's magical education..." },
//     { id: 9, title: "The Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1954, copies: 4, available: 3, color: "#556B2F", description: "An epic adventure through Middle Earth..." },
//     { id: 10, title: "Dune", author: "Frank Herbert", genre: "Science Fiction", year: 1965, copies: 3, available: 1, color: "#CD853F", description: "A science fiction epic set in a desert world..." },
//     { id: 11, title: "The Silent Patient", author: "Alex Michaelides", genre: "Thriller", year: 2019, copies: 4, available: 3, color: "#2F4F4F", description: "A woman shoots her husband and then never speaks again..." },
//     { id: 12, title: "Gone Girl", author: "Gillian Flynn", genre: "Thriller", year: 2012, copies: 3, available: 2, color: "#8B0000", description: "On their wedding anniversary, Nick's wife disappears..." },
//   ],
//   borrowedBooks: [
//     { id: 1, bookId: 8, bookTitle: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", color: "#8B0000", userId: 1, userName: "Alice Johnson", borrowedDate: "Mar 19, 2026", dueDate: "Apr 2, 2026", status: "borrowed", daysLeft: 2, fee: 0 },
//     { id: 2, bookId: 1, bookTitle: "The Great Gatsby", author: "F. Scott Fitzgerald", color: "#4a90d9", userId: 1, userName: "Alice Johnson", borrowedDate: "Mar 11, 2026", dueDate: "Mar 25, 2026", status: "overdue", daysLate: 6, fee: 3.00 },
//     { id: 3, bookId: 3, bookTitle: "1984", author: "George Orwell", color: "#2d6a4f", userId: 1, userName: "Alice Johnson", borrowedDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", returnedDate: "Mar 17, 2026", status: "returned", fee: 1.00 },
//     { id: 4, bookId: 9, bookTitle: "The Lord of the Rings", author: "J.R.R. Tolkien", color: "#556B2F", userId: 4, userName: "David Lee", borrowedDate: "Mar 28, 2026", dueDate: "Apr 11, 2026", status: "borrowed", daysLeft: 11, fee: 0 },
//     { id: 5, bookId: 2, bookTitle: "To Kill a Mockingbird", author: "Harper Lee", color: "#e07b39", userId: 2, userName: "Bob Smith", borrowedDate: "Mar 26, 2026", dueDate: "Apr 9, 2026", status: "borrowed", daysLeft: 9, fee: 0 },
//     { id: 6, bookId: 4, bookTitle: "Pride and Prejudice", author: "Jane Austen", color: "#c77dff", userId: 3, userName: "Carol White", borrowedDate: "Mar 23, 2026", dueDate: "Apr 6, 2026", status: "borrowed", daysLeft: 6, fee: 0 },
//     { id: 7, bookId: 6, bookTitle: "Brave New World", author: "Aldous Huxley", color: "#7B2FBE", userId: 5, userName: "Emma Davis", borrowedDate: "Mar 16, 2026", dueDate: "Mar 30, 2026", status: "overdue", daysLate: 1, fee: 0.50 },
//     { id: 8, bookId: 7, bookTitle: "The Alchemist", author: "Paulo Coelho", color: "#B8860B", userId: 3, userName: "Carol White", borrowedDate: "Mar 13, 2026", dueDate: "Mar 27, 2026", returnedDate: "Mar 28, 2026", status: "returned", fee: 0.50 },
//     { id: 9, bookId: 10, bookTitle: "Dune", author: "Frank Herbert", color: "#CD853F", userId: 2, userName: "Bob Smith", borrowedDate: "Mar 6, 2026", dueDate: "Mar 20, 2026", status: "overdue", daysLate: 11, fee: 5.50 },
//     { id: 10, bookId: 11, bookTitle: "The Silent Patient", author: "Alex Michaelides", color: "#2F4F4F", userId: 5, userName: "Emma Davis", borrowedDate: "Feb 28, 2026", dueDate: "Mar 10, 2026", returnedDate: "Mar 11, 2026", status: "returned", fee: 0.50 },
//   ],
//   users: [
//     { id: 1, name: "Alice Johnson", email: "alice@example.com", phone: "555-0101", joined: "Feb 15, 2024" },
//     { id: 2, name: "Bob Smith", email: "bob@example.com", phone: "555-0102", joined: "Mar 10, 2024" },
//     { id: 3, name: "Carol White", email: "carol@example.com", phone: "555-0103", joined: "Apr 1, 2024" },
//     { id: 4, name: "David Lee", email: "david@example.com", phone: "555-0104", joined: "May 5, 2024" },
//     { id: 5, name: "Emma Davis", email: "emma@example.com", phone: "555-0105", joined: "Jun 20, 2024" },
//   ],
//   notifications: [
//     { id: 1, message: "'Harry Potter and the Sorcerer's Stone' is due in 2 days. Please plan to return it.", date: "Mar 31, 2026", type: "warning", isNew: true },
//     { id: 2, message: "Your book 'The Great Gatsby' is overdue! Please return it to avoid further late fees.", date: "Mar 30, 2026", type: "error", isNew: true },
//     { id: 3, message: "You have successfully borrowed 'Harry Potter and the Sorcerer's Stone'.", date: "Mar 19, 2026", type: "info", isNew: false },
//   ],
// };

export const GENRES = ["Classic Fiction", "Dystopian Fiction", "Romance", "Fantasy", "Science Fiction", "Thriller", "Adventure", "Coming-of-Age"];

export const COVER_COLORS = ["#4a90d9","#e07b39","#2d6a4f","#c77dff","#8B6914","#7B2FBE","#B8860B","#8B0000","#556B2F","#2E86AB","#CD853F","#2F4F4F","#DC143C","#20B2AA","#9370DB"];

// export const USERS_AUTH = [
//   { email: "alice@example.com", password: "password123", role: "user", name: "Alice Johnson" },
//   { email: "admin@library.com", password: "admin123", role: "admin", name: "Admin User" },
// ];
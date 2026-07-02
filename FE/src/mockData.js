export const initialBooks = [
  {
    id: "BK001",
    title: "Đất Rừng Phương Nam",
    author: "Đoàn Giỏi",
    category: "Văn học Việt Nam",
    isbn: "978-604-2-08976-1",
    totalCopies: 10,
    availableCopies: 8,
    publisher: "NXB Kim Đồng",
    publishYear: 2020,
    shelfLocation: "A-12"
  },
  {
    id: "BK002",
    title: "Số Đỏ",
    author: "Vũ Trọng Phụng",
    category: "Văn học hiện đại",
    isbn: "978-604-69-9017-9",
    totalCopies: 5,
    availableCopies: 3,
    publisher: "NXB Văn Học",
    publishYear: 2018,
    shelfLocation: "A-15"
  },
  {
    id: "BK003",
    title: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh",
    author: "Nguyễn Nhật Ánh",
    category: "Truyện dài",
    isbn: "978-604-1-06105-9",
    totalCopies: 12,
    availableCopies: 10,
    publisher: "NXB Trẻ",
    publishYear: 2015,
    shelfLocation: "B-03"
  },
  {
    id: "BK004",
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Lập trình & Công nghệ",
    isbn: "978-0132350884",
    totalCopies: 6,
    availableCopies: 4,
    publisher: "Prentice Hall",
    publishYear: 2008,
    shelfLocation: "D-01"
  },
  {
    id: "BK005",
    title: "Nhà Giả Kim",
    author: "Paulo Coelho",
    category: "Văn học nước ngoài",
    isbn: "978-604-56-2911-7",
    totalCopies: 15,
    availableCopies: 15, // Fully available
    publisher: "NXB Hội Nhà Văn",
    publishYear: 2017,
    shelfLocation: "C-08"
  },
  {
    id: "BK006",
    title: "Đắc Nhân Tâm",
    author: "Dale Carnegie",
    category: "Kỹ năng sống",
    isbn: "978-604-58-4727-6",
    totalCopies: 8,
    availableCopies: 6,
    publisher: "NXB Tổng Hợp TP.HCM",
    publishYear: 2016,
    shelfLocation: "C-12"
  },
  {
    id: "BK007",
    title: "Lược Sử Loài Người (Sapiens)",
    author: "Yuval Noah Harari",
    category: "Khoa học lịch sử",
    isbn: "978-604-1-12502-7",
    totalCopies: 7,
    availableCopies: 5,
    publisher: "NXB Thế Giới",
    publishYear: 2018,
    shelfLocation: "E-05"
  },
  {
    id: "BK008",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    category: "Lập trình & Công nghệ",
    isbn: "978-0262033848",
    totalCopies: 4,
    availableCopies: 2,
    publisher: "MIT Press",
    publishYear: 2009,
    shelfLocation: "D-02"
  }
];

export const initialMembers = [
  {
    id: "MB001",
    name: "Nguyễn Văn A",
    email: "vana@library.com",
    phone: "0912345678",
    cardId: "LIB-2026-001",
    borrowedCount: 2,
    maxBorrowLimit: 5,
    status: "active"
  },
  {
    id: "MB002",
    name: "Trần Thị B",
    email: "thib@library.com",
    phone: "0987654321",
    cardId: "LIB-2026-002",
    borrowedCount: 0,
    maxBorrowLimit: 5,
    status: "active"
  },
  {
    id: "MB003",
    name: "Phạm Hoàng C",
    email: "hoangc@library.com",
    phone: "0905123456",
    cardId: "LIB-2026-003",
    borrowedCount: 3, // Currently has active overdue or normal borrows
    maxBorrowLimit: 5,
    status: "active"
  },
  {
    id: "MB004",
    name: "Lê Thị D",
    email: "thid@library.com",
    phone: "0934567890",
    cardId: "LIB-2026-004",
    borrowedCount: 0,
    maxBorrowLimit: 5,
    status: "suspended" // Blocked reader due to bad history
  },
  {
    id: "MB005",
    name: "Hoàng Văn E",
    email: "vane@library.com",
    phone: "0868888999",
    cardId: "LIB-2026-005",
    borrowedCount: 1,
    maxBorrowLimit: 3, // Junior limit
    status: "active"
  }
];

// Generates dynamic dates relative to today's date so that "overdue" is naturally present
const getRelativeDate = (offsetDays) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split("T")[0];
};

export const initialTransactions = [
  {
    id: "TX001",
    memberId: "MB001",
    memberName: "Nguyễn Văn A",
    books: [
      { id: "BK001", title: "Đất Rừng Phương Nam" },
      { id: "BK002", title: "Số Đỏ" }
    ],
    borrowDate: getRelativeDate(-10), // Borrowed 10 days ago
    dueDate: getRelativeDate(4),       // Due in 4 days
    returnDate: null,
    status: "active",
    fine: 0,
    notes: "Mượn phục vụ nghiên cứu văn học"
  },
  {
    id: "TX002",
    memberId: "MB003",
    memberName: "Phạm Hoàng C",
    books: [
      { id: "BK003", title: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh" },
      { id: "BK004", title: "Clean Code" }
    ],
    borrowDate: getRelativeDate(-20), // Borrowed 20 days ago
    dueDate: getRelativeDate(-6),     // Due 6 days ago (OVERDUE!)
    returnDate: null,
    status: "overdue",
    fine: 30000, // Calculated 5,000 * 6 days overdue
    notes: "Học tập lập trình"
  },
  {
    id: "TX003",
    memberId: "MB005",
    memberName: "Hoàng Văn E",
    books: [
      { id: "BK007", title: "Lược Sử Loài Người (Sapiens)" }
    ],
    borrowDate: getRelativeDate(-15),
    dueDate: getRelativeDate(-1), // Due yesterday
    returnDate: null,
    status: "overdue",
    fine: 5000, // 1 day overdue
    notes: ""
  },
  {
    id: "TX004",
    memberId: "MB002",
    memberName: "Trần Thị B",
    books: [
      { id: "BK006", title: "Đắc Nhân Tâm" },
      { id: "BK005", title: "Nhà Giả Kim" }
    ],
    borrowDate: getRelativeDate(-12),
    dueDate: getRelativeDate(2),
    returnDate: getRelativeDate(-1), // Returned yesterday
    status: "returned",
    fine: 0,
    notes: "Độc giả trả sách đúng hẹn, sách nguyên vẹn"
  },
  {
    id: "TX005",
    memberId: "MB003",
    memberName: "Phạm Hoàng C",
    books: [
      { id: "BK008", title: "Introduction to Algorithms" }
    ],
    borrowDate: getRelativeDate(-25),
    dueDate: getRelativeDate(-11),
    returnDate: getRelativeDate(-12), // Returned 1 day late
    status: "returned",
    fine: 5000, // Paid 5000 fine
    notes: "Trả muộn 1 ngày, đã thu tiền phạt"
  }
];

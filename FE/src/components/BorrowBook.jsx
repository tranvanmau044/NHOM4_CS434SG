import React, { useState } from "react";
import { Search, UserCheck, Book, Calendar, Info, Trash2, CheckCircle, AlertTriangle, Printer, Plus } from "lucide-react";

export default function BorrowBook({ books, members, onBorrowComplete }) {
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedBooks, setSelectedBooks] = useState([]);
  const [searchMember, setSearchMember] = useState("");
  const [searchBook, setSearchBook] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tất cả");

  const [borrowDate, setBorrowDate] = useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14); // Default 14 days
    return d.toISOString().split("T")[0];
  });
  const [notes, setNotes] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter members
  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchMember.toLowerCase()) ||
    m.cardId.toLowerCase().includes(searchMember.toLowerCase()) ||
    m.phone.includes(searchMember)
  );

  // Filter books
  const categories = ["Tất cả", ...new Set(books.map(b => b.category))];
  const filteredBooks = books.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(searchBook.toLowerCase()) ||
      b.author.toLowerCase().includes(searchBook.toLowerCase()) ||
      b.isbn.includes(searchBook);
    const matchesCategory = activeCategory === "Tất cả" || b.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSelectMember = (member) => {
    if (member.status === "suspended") {
      alert("Độc giả này đang bị KHÓA thẻ do vi phạm nội quy thư viện!");
      return;
    }
    setSelectedMember(member);
    setSearchMember(""); // Clear search after selection
  };

  const handleAddBook = (book) => {
    if (book.availableCopies <= 0) {
      alert("Sách này đã hết bản lưu trong kho!");
      return;
    }
    if (selectedBooks.find(b => b.id === book.id)) {
      alert("Sách đã có trong danh sách mượn!");
      return;
    }
    // Check reader borrow limit
    if (selectedMember) {
      const currentBorrowed = selectedMember.borrowedCount || 0;
      if (currentBorrowed + selectedBooks.length >= selectedMember.maxBorrowLimit) {
        alert(`Độc giả đã đạt giới hạn mượn tối đa (${selectedMember.maxBorrowLimit} cuốn)!`);
        return;
      }
    }
    setSelectedBooks([...selectedBooks, book]);
  };

  const handleRemoveBook = (bookId) => {
    setSelectedBooks(selectedBooks.filter(b => b.id !== bookId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMember) {
      alert("Vui lòng chọn độc giả!");
      return;
    }
    if (selectedBooks.length === 0) {
      alert("Vui lòng thêm ít nhất một cuốn sách vào danh sách mượn!");
      return;
    }

    const transactionId = "TX" + Math.floor(1000 + Math.random() * 9000);
    const newTransaction = {
      id: transactionId,
      memberId: selectedMember.id,
      memberName: selectedMember.name,
      books: selectedBooks.map(b => ({ id: b.id, title: b.title })),
      borrowDate,
      dueDate,
      returnDate: null,
      status: "active",
      fine: 0,
      notes
    };

    try {
      setIsSubmitting(true);
      const savedTransaction = await onBorrowComplete(newTransaction, selectedBooks.map(b => b.id), selectedMember.id);
      setReceipt(savedTransaction || newTransaction);
    } catch (err) {
      alert(err.message || "Khong the tao phieu muon.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSelectedMember(null);
    setSelectedBooks([]);
    setNotes("");
    setReceipt(null);
    // Reset dates
    setBorrowDate(new Date().toISOString().split("T")[0]);
    const d = new Date();
    d.setDate(d.getDate() + 14);
    setDueDate(d.toISOString().split("T")[0]);
  };

  if (receipt) {
    return (
      <div className="receipt-overlay">
        <div className="receipt-card">
          <div className="receipt-success-icon">
            <CheckCircle size={48} className="text-green" />
          </div>
          <h2 className="receipt-title">Lập Phiếu Mượn Thành Công!</h2>
          <p className="receipt-subtitle">Hóa đơn phiếu mượn mã số: <strong>{receipt.id}</strong></p>
          
          <div className="receipt-details">
            <div className="receipt-row">
              <span className="receipt-label">Độc giả:</span>
              <span className="receipt-value font-medium">{receipt.memberName} (Mã độc giả: {receipt.memberId})</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Ngày mượn:</span>
              <span className="receipt-value">{receipt.borrowDate}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Hạn trả:</span>
              <span className="receipt-value text-accent font-medium">{receipt.dueDate}</span>
            </div>
            {receipt.notes && (
              <div className="receipt-row">
                <span className="receipt-label">Ghi chú:</span>
                <span className="receipt-value italic">{receipt.notes}</span>
              </div>
            )}
            
            <div className="receipt-books-section">
              <h4 className="receipt-section-title">Danh sách sách mượn ({receipt.books.length}):</h4>
              <ul className="receipt-books-list">
                {receipt.books.map((b, i) => (
                  <li key={i}>
                    <span className="book-num">{i + 1}.</span> {b.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="receipt-actions">
            <button className="btn btn-secondary" onClick={() => window.print()}>
              <Printer size={16} /> In Biên Nhận
            </button>
            <button className="btn btn-primary" onClick={resetForm}>
              Tạo Phiếu Mới
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="borrow-container">
      <div className="page-header-row">
        <div>
          <h1 className="dashboard-title">Mượn Sách</h1>
          <p className="dashboard-subtitle">Lập phiếu mượn sách mới cho độc giả thư viện</p>
        </div>
      </div>

      <div className="borrow-layout">
        {/* Left Side: Selecting member & book */}
        <div className="borrow-left-pane">
          {/* Step 1: Reader Selection */}
          <div className="borrow-step-card">
            <div className="step-card-header">
              <div className="step-badge">1</div>
              <h3>Chọn Độc Giả</h3>
            </div>

            {!selectedMember ? (
              <div className="search-member-box">
                <div className="search-input-wrapper">
                  <Search className="search-icon" size={18} />
                  <input
                    type="text"
                    placeholder="Tìm kiếm độc giả (Tên, mã thẻ, số điện thoại)..."
                    value={searchMember}
                    onChange={(e) => setSearchMember(e.target.value)}
                    className="form-control input-with-icon"
                  />
                </div>
                {searchMember && (
                  <div className="member-results-dropdown">
                    {filteredMembers.length === 0 ? (
                      <div className="no-result">Không tìm thấy độc giả nào</div>
                    ) : (
                      filteredMembers.map(m => (
                        <div key={m.id} className="member-result-item" onClick={() => handleSelectMember(m)}>
                          <div className="member-info">
                            <span className="member-name">{m.name}</span>
                            <span className="member-meta">Mã thẻ: {m.cardId} | Đang mượn: {m.borrowedCount}/{m.maxBorrowLimit}</span>
                          </div>
                          <span className={`status-dot ${m.status}`}></span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="selected-member-profile">
                <div className="profile-details">
                  <div className="profile-avatar">
                    {selectedMember.name.charAt(0)}
                  </div>
                  <div className="profile-info">
                    <h4 className="profile-name">{selectedMember.name}</h4>
                    <p className="profile-meta">Mã thẻ: <strong className="text-h">{selectedMember.cardId}</strong></p>
                    <p className="profile-meta">Email: {selectedMember.email}</p>
                    <div className="profile-borrow-stats">
                      Sách đang giữ: <strong className="text-accent">{selectedMember.borrowedCount} / {selectedMember.maxBorrowLimit}</strong>
                    </div>
                  </div>
                </div>
                <button className="btn btn-sm btn-outline-danger" onClick={() => { setSelectedMember(null); setSelectedBooks([]); }}>
                  Thay đổi
                </button>
              </div>
            )}
          </div>

          {/* Step 2: Book Catalog Search */}
          <div className="borrow-step-card mt-6">
            <div className="step-card-header">
              <div className="step-badge">2</div>
              <h3>Chọn Sách Mượn</h3>
            </div>

            <div className="catalog-filters">
              <div className="search-input-wrapper mb-4">
                <Search className="search-icon" size={18} />
                <input
                  type="text"
                  placeholder="Tìm sách theo tiêu đề, tác giả, ISBN..."
                  value={searchBook}
                  onChange={(e) => setSearchBook(e.target.value)}
                  className="form-control input-with-icon"
                />
              </div>

              <div className="category-scroll-tabs">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`category-tab ${activeCategory === cat ? "active" : ""}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="books-catalog-grid">
              {filteredBooks.map(book => {
                const isAdded = selectedBooks.some(b => b.id === book.id);
                return (
                  <div className={`catalog-book-card ${isAdded ? "added" : ""}`} key={book.id}>
                    <div className="book-card-cover-art card-gradient-purple-blue">
                      <Book size={28} className="cover-icon" />
                      <div className="cover-text">{book.title}</div>
                    </div>
                    <div className="book-card-body">
                      <h4 className="book-card-title">{book.title}</h4>
                      <p className="book-card-author">{book.author}</p>
                      <p className="book-card-meta">Kho: {book.shelfLocation} | Thể loại: {book.category}</p>
                      <div className="book-card-footer">
                        <span className={`copies-badge ${book.availableCopies > 0 ? "in-stock" : "out-of-stock"}`}>
                          Còn {book.availableCopies}/{book.totalCopies} cuốn
                        </span>
                        <button
                          type="button"
                          className="btn btn-primary btn-xs btn-add"
                          onClick={() => handleAddBook(book)}
                          disabled={isAdded || book.availableCopies <= 0}
                        >
                          {isAdded ? "Đã thêm" : <><Plus size={12} /> Thêm</>}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Cart Summary & Submit Form */}
        <div className="borrow-right-pane">
          <div className="borrow-summary-card">
            <h3>Phiếu Mượn Tạm Tính</h3>
            <hr />

            {/* Cart Items List */}
            <div className="cart-items-section">
              <span className="section-label">Sách đã chọn ({selectedBooks.length})</span>
              {selectedBooks.length === 0 ? (
                <div className="empty-cart-state">
                  <Book size={32} className="text-muted" />
                  <p>Chưa có sách nào được chọn</p>
                </div>
              ) : (
                <div className="cart-list">
                  {selectedBooks.map((book) => (
                    <div className="cart-item" key={book.id}>
                      <div className="cart-item-details">
                        <div className="cart-item-title">{book.title}</div>
                        <div className="cart-item-author">{book.author} | {book.id}</div>
                      </div>
                      <button type="button" className="cart-item-remove" onClick={() => handleRemoveBook(book.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Transaction Date Forms */}
            <form onSubmit={handleSubmit} className="borrow-form-details">
              <div className="form-group">
                <label className="form-label">
                  <Calendar size={14} className="mr-1" /> Ngày mượn
                </label>
                <input
                  type="date"
                  value={borrowDate}
                  onChange={(e) => setBorrowDate(e.target.value)}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Calendar size={14} className="mr-1" /> Hạn trả dự kiến
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Ghi chú phiếu mượn</label>
                <textarea
                  placeholder="Ghi chú thêm (như trạng thái sách khi mượn, mục đích...)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="form-control textarea-notes"
                  rows="3"
                />
              </div>

              {selectedMember && (
                <div className="limit-alert-box">
                  <Info size={16} className="text-blue" />
                  <span>
                    Giới hạn độc giả: Sẽ mượn <strong>{selectedBooks.length}</strong> cuốn. Tổng số sách giữ sau khi mượn là <strong>{(selectedMember.borrowedCount || 0) + selectedBooks.length} / {selectedMember.maxBorrowLimit}</strong>.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary w-full justify-center btn-lg mt-4"
                disabled={!selectedMember || selectedBooks.length === 0 || isSubmitting}
              >
                Xác Nhận Cho Mượn
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

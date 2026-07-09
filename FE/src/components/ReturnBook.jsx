import React, { useState, useEffect } from "react";
import { Search, Calendar, DollarSign, BookOpen, User, CheckCircle2, AlertCircle, FileText, RefreshCw } from "lucide-react";

export default function ReturnBook({ 
  transactions, 
  onReturnComplete, 
  onRenewComplete,
  selectedReturnTransaction, 
  setSelectedReturnTransaction 
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTransaction, setActiveTransaction] = useState(null);
  
  // States for the return form
  const [bookConditions, setBookConditions] = useState({}); // bookId -> 'good' | 'damaged' | 'lost'
  const [damageFines, setDamageFines] = useState({}); // bookId -> fine amount
  const [renewDays, setRenewDays] = useState(7);
  const [notes, setNotes] = useState("");
  const [returnSuccess, setReturnSuccess] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRenewing, setIsRenewing] = useState(false);

  // If a transaction was pre-selected (e.g., clicked from Dashboard), set it active
  useEffect(() => {
    if (selectedReturnTransaction) {
      setActiveTransaction(selectedReturnTransaction);
      // Initialize book conditions
      const initialConditions = {};
      const initialFines = {};
      selectedReturnTransaction.books.forEach(b => {
        initialConditions[b.id] = "good";
        initialFines[b.id] = 0;
      });
      setBookConditions(initialConditions);
      setDamageFines(initialFines);
      setNotes(selectedReturnTransaction.notes || "");
    }
  }, [selectedReturnTransaction]);

  // Clean up selected transaction on unmount
  useEffect(() => {
    return () => {
      setSelectedReturnTransaction(null);
    };
  }, [setSelectedReturnTransaction]);

  // Filter active transactions
  const activeTransactions = transactions.filter(t => t.status === "active" || t.status === "overdue");

  const filteredTransactions = activeTransactions.filter(t => 
    t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.memberId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectTransaction = (tx) => {
    setActiveTransaction(tx);
    const initialConditions = {};
    const initialFines = {};
    tx.books.forEach(b => {
      initialConditions[b.id] = "good";
      initialFines[b.id] = 0;
    });
    setBookConditions(initialConditions);
    setDamageFines(initialFines);
    setNotes(tx.notes || "");
    setSearchQuery("");
  };

  const handleConditionChange = (bookId, condition) => {
    setBookConditions({
      ...bookConditions,
      [bookId]: condition
    });

    // Default damage fees
    let fine = 0;
    if (condition === "damaged") {
      fine = 25000; // Average damage cost
    } else if (condition === "lost") {
      fine = 100000; // Average book cost
    }

    setDamageFines({
      ...damageFines,
      [bookId]: fine
    });
  };

  const handleDamageFineChange = (bookId, val) => {
    const numericValue = parseInt(val) || 0;
    setDamageFines({
      ...damageFines,
      [bookId]: numericValue
    });
  };

  // Calculate days overdue and late fine
  const calculateOverdueStats = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    
    // Set hours to 0 to compare dates only
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const diffTime = today - due;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 0) {
      return {
        days: diffDays,
        fine: diffDays * 5000 // 5,000 VND per day overdue
      };
    }

    return { days: 0, fine: 0 };
  };

  const overdueStats = activeTransaction ? calculateOverdueStats(activeTransaction.dueDate) : { days: 0, fine: 0 };
  
  // Total additional fines (damage/lost)
  const totalDamageFines = Object.values(damageFines).reduce((sum, current) => sum + current, 0);
  const grandTotalFine = overdueStats.fine + totalDamageFines;

  const handleConfirmReturn = async (e) => {
    e.preventDefault();
    if (!activeTransaction) return;

    const returnedBookIds = activeTransaction.books.map(b => b.id);
    const returnDetails = {
      transactionId: activeTransaction.id,
      returnedBookIds,
      finePaid: grandTotalFine,
      returnDate: new Date().toISOString().split("T")[0],
      notes: notes + (totalDamageFines > 0 ? ` | Thu thêm phí hao mòn/mất sách: ${totalDamageFines.toLocaleString("vi-VN")}đ` : "")
    };

    try {
      setIsSubmitting(true);
      await onReturnComplete(returnDetails.transactionId, returnedBookIds, grandTotalFine, returnDetails.returnDate, returnDetails.notes);

      setReturnSuccess({
        ...activeTransaction,
        returnDate: returnDetails.returnDate,
        daysOverdue: overdueStats.days,
        lateFine: overdueStats.fine,
        damageFine: totalDamageFines,
        totalFine: grandTotalFine,
        bookConditions
      });

      setActiveTransaction(null);
    } catch (err) {
      alert(err.message || "Khong the tra sach.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRenew = async () => {
    if (!activeTransaction) return;
    if (overdueStats.days > 0) {
      alert("Sách đã quá hạn! Vui lòng làm thủ tục Trả sách và thanh toán phí phạt trước khi mượn lại.");
      return;
    }

    const currentDue = new Date(activeTransaction.dueDate);
    currentDue.setDate(currentDue.getDate() + parseInt(renewDays));
    const newDueDateStr = currentDue.toISOString().split("T")[0];

    try {
      setIsRenewing(true);
      await onRenewComplete(activeTransaction.id, newDueDateStr);
      alert(`Gia hạn thành công thêm ${renewDays} ngày! Hạn trả mới: ${newDueDateStr}`);
      setActiveTransaction(null);
    } catch (err) {
      alert(err.message || "Khong the gia han.");
    } finally {
      setIsRenewing(false);
    }
  };

  if (returnSuccess) {
    return (
      <div className="receipt-overlay">
        <div className="receipt-card return-receipt">
          <div className="receipt-success-icon">
            <CheckCircle2 size={48} className="text-green" />
          </div>
          <h2 className="receipt-title">Hoàn Tất Trả Sách</h2>
          <p className="receipt-subtitle">Biên nhận xử lý phiếu trả: <strong>{returnSuccess.id}</strong></p>

          <div className="receipt-details">
            <div className="receipt-row">
              <span className="receipt-label">Độc giả:</span>
              <span className="receipt-value font-medium">{returnSuccess.memberName}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Ngày mượn:</span>
              <span className="receipt-value">{returnSuccess.borrowDate}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Hạn trả:</span>
              <span className="receipt-value">{returnSuccess.dueDate}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Ngày trả thực tế:</span>
              <span className="receipt-value text-green font-medium">{returnSuccess.returnDate}</span>
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-row font-medium">
              <span className="receipt-label">Phạt quá hạn ({returnSuccess.daysOverdue} ngày):</span>
              <span className="receipt-value">{returnSuccess.lateFine.toLocaleString("vi-VN")}đ</span>
            </div>
            <div className="receipt-row font-medium">
              <span className="receipt-label">Phí bồi thường hư hỏng/mất:</span>
              <span className="receipt-value">{returnSuccess.damageFine.toLocaleString("vi-VN")}đ</span>
            </div>
            <div className="receipt-row grand-total">
              <span className="receipt-label">Tổng phạt đã thanh toán:</span>
              <span className="receipt-value text-red">{returnSuccess.totalFine.toLocaleString("vi-VN")}đ</span>
            </div>

            <div className="receipt-books-section">
              <h4 className="receipt-section-title">Danh sách sách trả:</h4>
              <ul className="receipt-books-list">
                {returnSuccess.books.map((b, i) => {
                  const cond = returnSuccess.bookConditions[b.id];
                  const condText = cond === "good" ? "Bình thường" : cond === "damaged" ? "Hao mòn/Hỏng" : "Mất sách";
                  const condClass = cond === "good" ? "text-green" : cond === "damaged" ? "text-orange" : "text-red";
                  return (
                    <li key={i} className="justify-between flex">
                      <span>{i + 1}. {b.title}</span>
                      <span className={`font-medium ${condClass}`}>({condText})</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="receipt-actions">
            <button className="btn btn-secondary animate-hover" onClick={() => window.print()}>
              In Hóa Đơn Trả
            </button>
            <button className="btn btn-primary" onClick={() => setReturnSuccess(null)}>
              Tiếp Tục Trả Sách
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="return-container">
      <div className="page-header-row">
        <div>
          <h1 className="dashboard-title">Trả Sách & Gia Hạn</h1>
          <p className="dashboard-subtitle">Tìm kiếm phiếu mượn đang hoạt động để làm thủ tục nhận trả</p>
        </div>
      </div>

      <div className="return-layout">
        {/* Left Side: Search active borrows */}
        <div className="return-left-pane">
          <div className="borrow-step-card">
            <div className="step-card-header">
              <div className="step-badge"><Search size={16} /></div>
              <h3>Tra Cứu Phiếu Mượn Hoạt Động</h3>
            </div>

            <div className="search-input-wrapper mb-4">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder="Tìm theo tên độc giả, mã thẻ hoặc mã phiếu mượn (TX...)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-control input-with-icon"
              />
            </div>

            <div className="active-slips-list">
              {filteredTransactions.length === 0 ? (
                <div className="no-result py-8">
                  <FileText size={32} className="text-muted mb-2 mx-auto block" />
                  Không tìm thấy phiếu mượn nào khớp với tìm kiếm
                </div>
              ) : (
                filteredTransactions.map((tx) => {
                  const overdue = calculateOverdueStats(tx.dueDate);
                  return (
                    <div 
                      key={tx.id} 
                      className={`active-slip-item ${activeTransaction?.id === tx.id ? "active" : ""}`}
                      onClick={() => handleSelectTransaction(tx)}
                    >
                      <div className="slip-left">
                        <div className="slip-id">{tx.id}</div>
                        <div className="slip-member">{tx.memberName} <span className="text-muted">({tx.memberId})</span></div>
                        <div className="slip-books-count">Sách: {tx.books.map(b => b.title).join(", ")}</div>
                      </div>
                      <div className="slip-right">
                        <div className="slip-dates">Hạn: {tx.dueDate}</div>
                        {overdue.days > 0 ? (
                          <span className="badge badge-danger">Trễ {overdue.days} ngày</span>
                        ) : (
                          <span className="badge badge-success">Còn hạn</span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Return Details and Action controls */}
        <div className="return-right-pane">
          {!activeTransaction ? (
            <div className="empty-return-details">
              <BookOpen size={48} className="text-muted mb-3" />
              <h3>Chọn một phiếu mượn để tiến hành trả sách</h3>
              <p>Chọn từ danh sách bên trái hoặc sử dụng ô tìm kiếm để tra cứu nhanh.</p>
            </div>
          ) : (
            <div className="borrow-summary-card">
              <div className="flex justify-between items-start">
                <div>
                  <span className="badge badge-accent mb-2">Thông tin phiếu mượn</span>
                  <h3>Phiếu: {activeTransaction.id}</h3>
                </div>
                {overdueStats.days > 0 && (
                  <div className="text-right">
                    <span className="badge badge-danger animate-pulse flex items-center gap-1">
                      <AlertCircle size={12} /> Quá Hạn {overdueStats.days} Ngày
                    </span>
                  </div>
                )}
              </div>
              <hr />

              {/* Member profile info */}
              <div className="member-mini-profile-box">
                <User size={18} className="text-accent" />
                <div>
                  <div className="font-semibold text-h">{activeTransaction.memberName}</div>
                  <div className="text-xs text-muted">Mã độc giả: {activeTransaction.memberId}</div>
                </div>
              </div>

              {/* Return dates info */}
              <div className="dates-comparison-box">
                <div className="date-item">
                  <span className="date-label">Ngày mượn</span>
                  <span className="date-value">{activeTransaction.borrowDate}</span>
                </div>
                <div className="date-item">
                  <span className="date-label">Hạn trả dự kiến</span>
                  <span className="date-value text-accent font-semibold">{activeTransaction.dueDate}</span>
                </div>
              </div>

              {/* Book grading condition section */}
              <div className="books-grading-section mt-4">
                <span className="section-label">Đánh giá tình trạng sách trả</span>
                <div className="grading-list">
                  {activeTransaction.books.map((book) => {
                    const currentCondition = bookConditions[book.id] || "good";
                    const currentDamageFine = damageFines[book.id] || 0;
                    return (
                      <div className="grade-item-card" key={book.id}>
                        <div className="grade-book-title font-medium text-h">{book.title}</div>
                        <div className="grade-controls-row">
                          <div className="condition-buttons">
                            <button
                              type="button"
                              className={`cond-btn good ${currentCondition === "good" ? "active" : ""}`}
                              onClick={() => handleConditionChange(book.id, "good")}
                            >
                              Tốt
                            </button>
                            <button
                              type="button"
                              className={`cond-btn damaged ${currentCondition === "damaged" ? "active" : ""}`}
                              onClick={() => handleConditionChange(book.id, "damaged")}
                            >
                              Hỏng/Mòn
                            </button>
                            <button
                              type="button"
                              className={`cond-btn lost ${currentCondition === "lost" ? "active" : ""}`}
                              onClick={() => handleConditionChange(book.id, "lost")}
                            >
                              Mất
                            </button>
                          </div>

                          {currentCondition !== "good" && (
                            <div className="fine-input-wrapper">
                              <span className="fine-label-text">Phạt bồi thường (đ):</span>
                              <input
                                type="number"
                                value={currentDamageFine}
                                onChange={(e) => handleDamageFineChange(book.id, e.target.value)}
                                className="form-control fine-number-input"
                                min="0"
                                step="5000"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Financial Calculation Box */}
              <div className="fees-calculation-box mt-4">
                <div className="calc-row">
                  <span>Phí phạt quá hạn (5.000đ/ngày):</span>
                  <span>{overdueStats.fine.toLocaleString("vi-VN")} đ</span>
                </div>
                <div className="calc-row">
                  <span>Phí bồi thường sách phát sinh:</span>
                  <span>{totalDamageFines.toLocaleString("vi-VN")} đ</span>
                </div>
                <hr className="divider-dashed" />
                <div className="calc-row font-bold text-lg">
                  <span className="text-h">Tổng phí phạt phải thu:</span>
                  <span className="text-red">{grandTotalFine.toLocaleString("vi-VN")} đ</span>
                </div>
              </div>

              {/* Form notes */}
              <div className="form-group mt-3">
                <label className="form-label">Ghi chú trả sách</label>
                <textarea
                  placeholder="Ghi chú thêm về trạng thái sách hoặc tình trạng đóng phạt..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="form-control text-xs"
                  rows="2"
                />
              </div>

              {/* Actions: Return Book or Renew */}
              <div className="return-actions-row">
                <button
                  type="button"
                  className="btn btn-primary flex-grow justify-center"
                  onClick={handleConfirmReturn}
                  disabled={isSubmitting}
                >
                  Xác Nhận Trả Sách
                </button>
                
                {overdueStats.days === 0 && (
                  <div className="renew-action-group">
                    <select 
                      value={renewDays} 
                      onChange={(e) => setRenewDays(e.target.value)}
                      className="form-control renew-select"
                    >
                      <option value={7}>Gia hạn 7 ngày</option>
                      <option value={14}>Gia hạn 14 ngày</option>
                      <option value={30}>Gia hạn 30 ngày</option>
                    </select>
                    <button
                      type="button"
                      className="btn btn-secondary btn-renew"
                      onClick={handleRenew}
                      disabled={isRenewing}
                      title="Gia hạn phiếu mượn"
                    >
                      <RefreshCw size={14} /> Gia hạn
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { BookOpen, Users, AlertTriangle, Clock, Calendar, CheckCircle2, ArrowRight } from "lucide-react";

export default function Dashboard({ books, members, transactions, setTab, setSelectedReturnTransaction }) {
  // Calculations
  const totalBooks = books.reduce((acc, curr) => acc + curr.totalCopies, 0);
  const activeBorrows = transactions.filter(t => t.status === "active" || t.status === "overdue");
  const totalBorrowedBooksCount = activeBorrows.reduce((acc, curr) => acc + curr.books.length, 0);
  
  const overdueTransactions = transactions.filter(t => t.status === "overdue");
  const totalActiveMembers = members.filter(m => m.status === "active").length;

  // Recent transactions (last 5)
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.borrowDate) - new Date(a.borrowDate))
    .slice(0, 5);

  const handleReturnAction = (transaction) => {
    setSelectedReturnTransaction(transaction);
    setTab("return");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Tổng quan Thư viện</h1>
          <p className="dashboard-subtitle">Theo dõi tình hình mượn trả và hiệu suất hoạt động</p>
        </div>
        <div className="current-date-badge">
          <Calendar size={16} />
          <span>Hôm nay: {new Date().toLocaleDateString("vi-VN")}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card card-gradient-blue">
          <div className="stat-icon-wrapper">
            <BookOpen className="stat-icon" size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Tổng đầu sách</span>
            <span className="stat-value">{totalBooks}</span>
            <span className="stat-desc">Mã sách khác nhau: {books.length}</span>
          </div>
        </div>

        <div className="stat-card card-gradient-purple">
          <div className="stat-icon-wrapper">
            <Clock className="stat-icon" size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Đang mượn</span>
            <span className="stat-value">{totalBorrowedBooksCount}</span>
            <span className="stat-desc">{activeBorrows.length} phiếu mượn hoạt động</span>
          </div>
        </div>

        <div className="stat-card card-gradient-red">
          <div className="stat-icon-wrapper">
            <AlertTriangle className="stat-icon" size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Quá hạn trả</span>
            <span className="stat-value text-red">{overdueTransactions.length}</span>
            <span className="stat-desc">Cần gửi thông báo nhắc nhở</span>
          </div>
        </div>

        <div className="stat-card card-gradient-green">
          <div className="stat-icon-wrapper">
            <Users className="stat-icon" size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Độc giả hoạt động</span>
            <span className="stat-value">{totalActiveMembers}</span>
            <span className="stat-desc">Trên tổng số {members.length} độc giả</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content-layout">
        {/* Recent Transactions */}
        <div className="dashboard-section section-recent-activity">
          <div className="section-header">
            <h2>Hoạt động gần đây</h2>
            <button className="text-button" onClick={() => setTab("transactions")}>
              Xem tất cả <ArrowRight size={16} />
            </button>
          </div>
          <div className="recent-list">
            {recentTransactions.map((tx) => (
              <div className="activity-item-card" key={tx.id}>
                <div className="activity-status-indicator">
                  {tx.status === "returned" ? (
                    <div className="badge-circle badge-green">
                      <CheckCircle2 size={16} />
                    </div>
                  ) : tx.status === "overdue" ? (
                    <div className="badge-circle badge-red animate-pulse">
                      <AlertTriangle size={16} />
                    </div>
                  ) : (
                    <div className="badge-circle badge-blue">
                      <Clock size={16} />
                    </div>
                  )}
                </div>
                <div className="activity-details">
                  <div className="activity-primary-line">
                    <span className="activity-member-name">{tx.memberName}</span>
                    <span className="activity-action-text">
                      {tx.status === "returned" ? "đã trả" : "đã mượn"} {tx.books.length} cuốn sách
                    </span>
                  </div>
                  <div className="activity-book-titles">
                    {tx.books.map(b => b.title).join(", ")}
                  </div>
                  <div className="activity-time-line">
                    <span>Mượn ngày: {tx.borrowDate}</span>
                    {tx.returnDate ? (
                      <span className="text-green-dim"> - Trả ngày: {tx.returnDate}</span>
                    ) : (
                      <span className={tx.status === "overdue" ? "text-red-dim font-medium" : "text-gray-dim"}>
                        {" "} - Hạn trả: {tx.dueDate}
                      </span>
                    )}
                  </div>
                </div>
                {!tx.returnDate && (
                  <button className="btn btn-secondary btn-sm" onClick={() => handleReturnAction(tx)}>
                    Trả sách
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action Panel & Warning List */}
        <div className="dashboard-section section-action-warnings">
          <h2>Xử lý nhanh</h2>
          <div className="quick-actions-box">
            <button className="btn btn-primary w-full justify-center" onClick={() => setTab("borrow")}>
              <BookOpen size={18} /> Lập Phiếu Mượn Sách
            </button>
            <button className="btn btn-secondary w-full justify-center" onClick={() => setTab("return")}>
              <Clock size={18} /> Lập Phiếu Trả Sách
            </button>
          </div>

          <h2 className="mt-6">Cảnh báo Quá hạn ({overdueTransactions.length})</h2>
          <div className="warning-list">
            {overdueTransactions.length === 0 ? (
              <div className="empty-warning">
                <CheckCircle2 size={32} className="text-green" />
                <p>Không có phiếu mượn quá hạn nào!</p>
              </div>
            ) : (
              overdueTransactions.map((tx) => {
                const daysOverdue = Math.ceil(
                  (new Date() - new Date(tx.dueDate)) / (1000 * 60 * 60 * 24)
                );
                return (
                  <div className="warning-item" key={tx.id}>
                    <div className="warning-left">
                      <div className="warning-member-name">{tx.memberName}</div>
                      <div className="warning-meta">
                        Trễ: <span className="text-red font-medium">{daysOverdue} ngày</span> | Phạt: {tx.fine.toLocaleString("vi-VN")}đ
                      </div>
                      <div className="warning-books">
                        Sách: {tx.books.map(b => b.title).join(", ")}
                      </div>
                    </div>
                    <button className="btn btn-danger btn-xs" onClick={() => handleReturnAction(tx)}>
                      Thu hồi
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

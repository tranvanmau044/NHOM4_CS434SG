import React, { useState } from "react";
import { Search, Calendar, CheckCircle2, Clock, AlertTriangle, ArrowRightLeft, FileText, ArrowUpRight } from "lucide-react";

export default function Transactions({ transactions, setTab, setSelectedReturnTransaction }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const handleReturnRedirect = (tx) => {
    setSelectedReturnTransaction(tx);
    setTab("return");
  };

  // Filter transactions
  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = 
      tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.memberId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.books.some(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()));

    let matchesStatus = true;
    if (statusFilter === "active") {
      matchesStatus = tx.status === "active";
    } else if (statusFilter === "overdue") {
      matchesStatus = tx.status === "overdue";
    } else if (statusFilter === "returned") {
      matchesStatus = tx.status === "returned";
    }

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="transactions-container">
      <div className="page-header-row">
        <div>
          <h1 className="dashboard-title">Danh Sách Phiếu Mượn</h1>
          <p className="dashboard-subtitle">Quản lý và tra cứu toàn bộ hồ sơ lịch sử mượn trả sách</p>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="table-controls-card">
        <div className="search-input-wrapper flex-grow max-w-md">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Tìm theo mã phiếu, tên độc giả, tên sách..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-control input-with-icon"
          />
        </div>

        <div className="status-filter-tabs">
          <button
            onClick={() => setStatusFilter("all")}
            className={`filter-tab-btn ${statusFilter === "all" ? "active" : ""}`}
          >
            Tất cả ({transactions.length})
          </button>
          <button
            onClick={() => setStatusFilter("active")}
            className={`filter-tab-btn ${statusFilter === "active" ? "active-tab-active" : ""}`}
          >
            Đang mượn ({transactions.filter(t => t.status === "active").length})
          </button>
          <button
            onClick={() => setStatusFilter("overdue")}
            className={`filter-tab-btn ${statusFilter === "overdue" ? "overdue-tab-active" : ""}`}
          >
            Quá hạn ({transactions.filter(t => t.status === "overdue").length})
          </button>
          <button
            onClick={() => setStatusFilter("returned")}
            className={`filter-tab-btn ${statusFilter === "returned" ? "returned-tab-active" : ""}`}
          >
            Đã trả ({transactions.filter(t => t.status === "returned").length})
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="table-responsive-card">
        {filteredTransactions.length === 0 ? (
          <div className="empty-table-state">
            <FileText size={48} className="text-muted mb-3" />
            <h3>Không tìm thấy dữ liệu phiếu mượn</h3>
            <p>Vui lòng thử lại với từ khóa tìm kiếm hoặc bộ lọc khác.</p>
          </div>
        ) : (
          <table className="custom-table">
            <thead>
              <tr>
                <th>Mã phiếu</th>
                <th>Độc giả</th>
                <th>Sách mượn</th>
                <th>Ngày mượn</th>
                <th>Hạn trả</th>
                <th>Ngày trả thực</th>
                <th>Trạng thái</th>
                <th>Tiền phạt</th>
                <th className="text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="table-row-hover">
                  <td className="font-semibold text-h">{tx.id}</td>
                  <td>
                    <div className="member-cell">
                      <span className="member-cell-name">{tx.memberName}</span>
                      <span className="member-cell-id">{tx.memberId}</span>
                    </div>
                  </td>
                  <td>
                    <div className="books-cell">
                      {tx.books.map((b, i) => (
                        <div key={b.id} className="book-tag">
                          {b.title}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td>{tx.borrowDate}</td>
                  <td className="font-medium">{tx.dueDate}</td>
                  <td>{tx.returnDate || <span className="text-muted-dim">—</span>}</td>
                  <td>
                    {tx.status === "returned" ? (
                      <span className="badge badge-success flex items-center gap-1 w-max">
                        <CheckCircle2 size={12} /> Đã trả
                      </span>
                    ) : tx.status === "overdue" ? (
                      <span className="badge badge-danger flex items-center gap-1 w-max animate-pulse">
                        <AlertTriangle size={12} /> Quá hạn
                      </span>
                    ) : (
                      <span className="badge badge-blue flex items-center gap-1 w-max">
                        <Clock size={12} /> Đang mượn
                      </span>
                    )}
                  </td>
                  <td className={tx.fine > 0 ? "text-red font-medium" : "text-muted-dim"}>
                    {tx.fine > 0 ? `${tx.fine.toLocaleString("vi-VN")} đ` : "—"}
                  </td>
                  <td className="text-center">
                    {tx.returnDate ? (
                      <span className="text-xs text-muted">Hoàn thành</span>
                    ) : (
                      <button
                        className="btn btn-secondary btn-xs flex items-center gap-1 mx-auto"
                        onClick={() => handleReturnRedirect(tx)}
                      >
                        Trả sách <ArrowUpRight size={12} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

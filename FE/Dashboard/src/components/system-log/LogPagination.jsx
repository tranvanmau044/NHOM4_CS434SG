import React from 'react';

const LogPagination = ({ 
  lang, 
  activePage, 
  setActivePage, 
  totalItems, 
  totalPages, 
  loading, 
  ITEMS_PER_PAGE 
}) => {
  const startIdx = (activePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx   = Math.min(activePage * ITEMS_PER_PAGE, totalItems);
  const paginationInfo = lang === "vi"
    ? `Hiển thị ${startIdx}–${endIdx} trong tổng số ${totalItems} bản ghi`
    : `Showing ${startIdx}–${endIdx} of ${totalItems} records`;

  const getPageNumbers = () => {
    const pages = [];
    const range = 1;
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= activePage - range && i <= activePage + range)) {
        pages.push(i);
      } else if ((i === 2 && activePage - range > 2) || (i === totalPages - 1 && activePage + range < totalPages - 1)) {
        pages.push("...");
      }
    }
    return pages.filter((item, idx, arr) => item !== "..." || arr[idx - 1] !== "...");
  };

  return (
    <div className="table-pagination">
      <span className="pagination-info">{loading ? "..." : paginationInfo}</span>
      <div className="pagination-controls">
        <button className="pag-btn" onClick={() => setActivePage(p => Math.max(1, p - 1))} disabled={activePage === 1 || loading}>&lt;</button>
        {getPageNumbers().map((num, idx) =>
          num === "..."
            ? <span key={`d${idx}`} className="pag-dots">...</span>
            : <button key={num} className={`pag-btn ${activePage === num ? "active" : ""}`} onClick={() => setActivePage(num)} disabled={loading}>{num}</button>
        )}
        <button className="pag-btn" onClick={() => setActivePage(p => Math.min(totalPages, p + 1))} disabled={activePage === totalPages || loading}>&gt;</button>
      </div>
    </div>
  );
};

export default LogPagination;

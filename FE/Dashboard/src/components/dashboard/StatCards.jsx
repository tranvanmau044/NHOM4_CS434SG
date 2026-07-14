import React from 'react';
import { IconBook, IconUsers, IconUserPlus, IconWarning, IconBookmark } from '../Icons';

const Skeleton = ({ width = "100%", height = "20px", className = "" }) => (
  <div
    className={`skeleton-box ${className}`}
    style={{ width, height, borderRadius: "6px", background: "linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%)", backgroundSize: "400% 100%", animation: "shimmer 1.4s infinite" }}
  />
);

const StatCards = ({ stats, loading, t, setShowBookModal }) => {
  const totalBooks       = stats?.totalBooks       ?? "—";
  const activeBorrowers  = stats?.activeBorrowers  ?? "—";
  const overdue          = stats?.overdue          ?? "—";
  const newMembers       = stats?.newMembers       ?? "—";
  const reservedBooks    = stats?.reservedBooks    ?? "—";

  const formatNum = (n) => (typeof n === "number" ? n.toLocaleString("vi-VN") : n);

  return (
    <section className="stats-row-card">
      <div className="stat-column" style={{ cursor: 'pointer' }} onClick={() => setShowBookModal(true)}>
        <div className="stat-meta">
          <span className="stat-label">{t.totalBooks}</span>
          <IconBook className="stat-icon-svg blue-icon" />
        </div>
        {loading ? <Skeleton height="32px" /> : <div className="stat-value" style={{ textDecoration: 'underline dotted #0f52d6' }}>{formatNum(totalBooks)}</div>}
        <div className="stat-subtext green-trend">
          <svg className="trend-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
          </svg>
          <span>{t.trendThisMonth}</span>
        </div>
      </div>

      <div className="stat-column">
        <div className="stat-meta">
          <span className="stat-label">{t.activeBorrowers}</span>
          <IconUsers className="stat-icon-svg gray-icon" />
        </div>
        {loading ? <Skeleton height="32px" /> : <div className="stat-value">{formatNum(activeBorrowers)}</div>}
        <div className="stat-subtext gray-trend">{t.activeBorrowersSubLine1}<br />{t.activeBorrowersSubLine2}</div>
      </div>

      <div className="stat-column border-alert-left">
        <div className="stat-meta">
          <span className="stat-label red-label">{t.overdue}</span>
          <IconWarning className="stat-icon-svg red-icon" />
        </div>
        {loading ? <Skeleton height="32px" /> : <div className="stat-value red-value">{formatNum(overdue)}</div>}
        <div className="stat-subtext red-trend">{t.actionRequired}</div>
      </div>

      <div className="stat-column">
        <div className="stat-meta">
          <span className="stat-label">{t.newMembers}</span>
          <IconUserPlus className="stat-icon-svg gray-icon" />
        </div>
        {loading ? <Skeleton height="32px" /> : <div className="stat-value">{formatNum(newMembers)}</div>}
        <div className="stat-subtext gray-trend">{t.thisWeek}</div>
      </div>

      <div className="stat-column">
        <div className="stat-meta">
          <span className="stat-label">{t.reservedBooks}</span>
          <IconBookmark className="stat-icon-svg orange-icon" />
        </div>
        {loading ? <Skeleton height="32px" /> : <div className="stat-value">{formatNum(reservedBooks)}</div>}
        <div className="stat-subtext gray-trend">{t.pending}</div>
      </div>
    </section>
  );
};

export default StatCards;

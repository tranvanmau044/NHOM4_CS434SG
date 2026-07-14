import React, { useState } from 'react';
import { translations } from '../translations';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { exportWordReport, exportExcelReport } from '../utils/exportHelper';
import BookDetailModal from '../components/BookDetailModal';
import { IconBook, IconCalendar, IconDownload, IconChart, IconCheckCircle } from '../components/Icons';
import { useDashboardData } from '../hooks/useDashboardData';
import StatCards from '../components/dashboard/StatCards';
import ActivityChart from '../components/dashboard/ActivityChart';
import GenreDistribution from '../components/dashboard/GenreDistribution';
import OutOfStock from '../components/dashboard/OutOfStock';
import RecentLogs from '../components/dashboard/RecentLogs';
import '../styles/Dashboard.css';

const Dashboard = ({ navigateTo, initialLang = "vi", onLangChange }) => {
  const [lang, setLang] = useState(initialLang);
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-01-01`;
  });
  const [endDate, setEndDate] = useState(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  });
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showBookModal, setShowBookModal] = useState(false);

  const { stats, loading, apiError, chartData } = useDashboardData();

  const handleInputClick = (e) => {
    if (typeof e.target.showPicker === 'function') e.target.showPicker();
  };

  const toggleLanguage = () => {
    const newLang = lang === "vi" ? "en" : "vi";
    setLang(newLang);
    if (onLangChange) onLangChange(newLang);
  };

  const t = translations[lang];

  const handleExport = (type) => {
    setShowExportDropdown(false);
    setToastMessage(type === "word" ? t.exportWord + "..." : t.exportExcel + "...");
    if (type === "word") exportWordReport(lang, t);
    else exportExcelReport(lang, t);
    setTimeout(() => {
      setToastMessage(t.exportSuccess);
      setTimeout(() => setToastMessage(""), 2000);
    }, 1500);
  };

  return (
    <div className="app-layout">
      {/* Skeleton shimmer keyframe */}
      <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>

      {/* Toast */}
      {toastMessage && (
        <div className="custom-toast">
          <IconCheckCircle className="toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* API error banner */}
      {apiError && (
        <div style={{ background:"#fef2f2", color:"#b91c1c", padding:"10px 24px", fontSize:"0.85rem", textAlign:"center" }}>
          ⚠️ {lang === "vi" ? "Không kết nối được server" : "Cannot reach server"} ({apiError}) — {lang === "vi" ? "đang hiển thị dữ liệu tĩnh" : "showing static data"}
        </div>
      )}

      <Header lang={lang} toggleLanguage={toggleLanguage} t={t} isLogPage={false} />

      <div className="dashboard-container">
        <Sidebar activeMenu="dashboard" navigateTo={navigateTo} t={t} />

        <main className="main-content">
          {/* Top Info Bar */}
          <div className="dashboard-info-bar">
            <div>
              <h1 className="dashboard-title">{t.adminDashboard}</h1>
              <p className="dashboard-subtitle">{t.realtimeData}</p>
            </div>
            <div className="dashboard-actions">
              <div className="date-picker-pill">
                <IconCalendar className="action-icon calendar-icon" />
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} onClick={handleInputClick} className="date-input" />
                <span className="date-separator">-</span>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} onClick={handleInputClick} className="date-input" />
              </div>
              <div className="export-container" style={{ position: 'relative' }}>
                <button className="export-report-btn" onClick={() => setShowExportDropdown(!showExportDropdown)}>
                  <IconDownload className="action-icon" />
                  <span>{t.exportReport}</span>
                </button>
                {showExportDropdown && (
                  <div className="export-dropdown-menu">
                    <div className="export-dropdown-item" onClick={() => handleExport("word")}>
                      <IconBook className="export-item-icon" />
                      <span>{t.exportWord}</span>
                    </div>
                    <div className="export-dropdown-item" onClick={() => handleExport("excel")}>
                      <IconChart className="export-item-icon" />
                      <span>{t.exportExcel}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <StatCards stats={stats} loading={loading} t={t} setShowBookModal={setShowBookModal} />

          {/* Core Dashboard Grid */}
          <div className="dashboard-grid">
            <div className="left-grid-column">
              {/* Activity Chart */}
              <ActivityChart chartData={chartData} t={t} />

              {/* Sub-grid */}
              <div className="sub-grid-container">
                {/* Donut */}
                <GenreDistribution t={t} />

                {/* Alerts */}
                <OutOfStock stats={stats} loading={loading} t={t} lang={lang} />
              </div>
            </div>

            {/* Right Column — System Log Timeline */}
            <RecentLogs stats={stats} loading={loading} t={t} lang={lang} navigateTo={navigateTo} />
          </div>
        </main>
      </div>

      <Footer t={t} />

      {showBookModal && (
        <BookDetailModal
          isOpen={showBookModal}
          onClose={() => setShowBookModal(false)}
          lang={lang}
          t={t}
        />
      )}
    </div>
  );
};

export default Dashboard;
import React, { useState } from 'react';
import { translations } from '../translations';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { exportWordReport, exportExcelReport } from '../utils/exportHelper';
import {
  IconCheckCircle, IconSync, IconActivity, IconDownload, IconBook, IconChart
} from '../components/Icons';
import { useSystemLogs } from '../hooks/useSystemLogs';
import LogFilter from '../components/system-log/LogFilter';
import LogTable from '../components/system-log/LogTable';
import LogPagination from '../components/system-log/LogPagination';
import '../styles/SystemLog.css';

const SystemLog = ({ navigateTo, initialLang = "vi", onLangChange }) => {
  const [lang, setLang] = useState(initialLang);
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const t = translations[lang];

  const {
    activePage, setActivePage,
    filterType, setFilterType,
    searchInput, setSearchInput,
    records,
    totalItems,
    totalPages,
    loading,
    apiError,
    todaysTxn,
    ITEMS_PER_PAGE,
    applyFilter,
    fetchLogs
  } = useSystemLogs();

  const toggleLanguage = () => {
    const newLang = lang === "vi" ? "en" : "vi";
    setLang(newLang);
    if (onLangChange) onLangChange(newLang);
  };

  return (
    <div className="app-layout">
      <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>

      <Header lang={lang} toggleLanguage={toggleLanguage} t={t} isLogPage={true} />

      <div className="dashboard-container">
        <Sidebar activeMenu="system-log" navigateTo={navigateTo} t={t} showLogSubMenu={true} />

        <main className="main-content">
          {/* Breadcrumbs */}
          <div className="breadcrumb-nav">
            <span className="breadcrumb-item">{t.system}</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">{t.log}</span>
          </div>

          {/* Toast */}
          {toastMessage && (
            <div className="custom-toast">
              <IconCheckCircle style={{width:16,height:16,color:'#10b981'}} />
              <span>{toastMessage}</span>
            </div>
          )}

          {/* Title */}
          <div className="log-title-bar">
            <div>
              <h1 className="log-page-title">{t.title}</h1>
              <p className="log-page-subtitle">{t.subtitle}</p>
            </div>
            <div className="log-actions">
              {/* Export dropdown */}
              <div style={{ position: 'relative' }}>
                <button className="btn-secondary" onClick={() => setShowExportDropdown(v => !v)}>
                  <IconDownload className="action-icon" />
                  <span>{t.exportReport}</span>
                </button>
                {showExportDropdown && (
                  <div className="export-dropdown-menu" style={{ right: 0, left: 'auto' }}>
                    <div className="export-dropdown-item" onClick={() => {
                      setShowExportDropdown(false);
                      setToastMessage('Đang xuất Word...');
                      exportWordReport(lang, t);
                      setTimeout(() => { setToastMessage('Xuất Word thành công!'); setTimeout(() => setToastMessage(''), 2000); }, 1500);
                    }}>
                      <IconBook className="export-item-icon" /><span>{t.exportWord || 'Xuất Word'}</span>
                    </div>
                    <div className="export-dropdown-item" onClick={() => {
                      setShowExportDropdown(false);
                      setToastMessage('Đang xuất Excel...');
                      exportExcelReport(lang, t);
                      setTimeout(() => { setToastMessage('Xuất Excel thành công!'); setTimeout(() => setToastMessage(''), 2000); }, 1500);
                    }}>
                      <IconChart className="export-item-icon" /><span>{t.exportExcel || 'Xuất Excel'}</span>
                    </div>
                  </div>
                )}
              </div>
              <button className="btn-primary-blue" onClick={() => { setActivePage(1); fetchLogs(); }}>
                <IconSync className="action-icon" />
                <span>{t.refresh}</span>
              </button>
            </div>
          </div>

          {/* API Error */}
          {apiError && (
            <div style={{ background:"#fef2f2", color:"#b91c1c", padding:"10px 16px", borderRadius:"8px", marginBottom:"12px", fontSize:"0.85rem" }}>
              ⚠️ {lang === "vi" ? "Không kết nối được server" : "Cannot reach server"}: {apiError}
            </div>
          )}

          {/* Filter Panel */}
          <LogFilter 
            t={t} 
            searchInput={searchInput} 
            setSearchInput={setSearchInput} 
            filterType={filterType} 
            setFilterType={setFilterType} 
            setActivePage={setActivePage} 
            applyFilter={applyFilter} 
          />

          {/* Table */}
          <section className="table-card">
            <LogTable 
              t={t} 
              lang={lang} 
              loading={loading} 
              records={records} 
              ITEMS_PER_PAGE={ITEMS_PER_PAGE} 
            />

            {/* Pagination */}
            <LogPagination 
              lang={lang} 
              activePage={activePage} 
              setActivePage={setActivePage} 
              totalItems={totalItems} 
              totalPages={totalPages} 
              loading={loading} 
              ITEMS_PER_PAGE={ITEMS_PER_PAGE} 
            />
          </section>

          {/* Bottom Status Cards */}
          <section className="log-bottom-row">
            <div className="log-status-card">
              <div className="card-status-icon-circle green-circle">
                <IconCheckCircle className="status-card-icon" />
              </div>
              <div className="card-status-details">
                <span className="card-status-label">{t.sysStatusLabel}</span>
                <span className="card-status-value green-text">{t.sysStatusVal}</span>
              </div>
            </div>

            <div className="log-status-card">
              <div className="card-status-icon-circle blue-circle">
                <IconSync className="status-card-icon" />
              </div>
              <div className="card-status-details">
                <span className="card-status-label">{t.sysTxnLabel}</span>
                <span className="card-status-value">{todaysTxn}</span>
              </div>
            </div>

            <div className="log-status-card">
              <div className="card-status-icon-circle red-circle">
                <IconActivity className="status-card-icon" />
              </div>
              <div className="card-status-details">
                <span className="card-status-label">{t.sysIssueLabel}</span>
                <span className="card-status-value">0</span>
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer t={t} />
    </div>
  );
};

export default SystemLog;

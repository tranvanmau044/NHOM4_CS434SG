import React from 'react';
import { IconAlertCircle, IconRefreshClock } from '../Icons';

const OutOfStock = ({ stats, loading, t, lang }) => {
  const outOfStock = stats?.outOfStock ?? [];

  return (
    <div className="chart-card sub-card system-alerts-card">
      <h3 className="card-title select-title">{t.systemAlerts}</h3>
      <div className="alert-list">
        <div className="alert-list-item warning-tooltip-trigger">
          <div className="alert-icon-circle red-alert">
            <IconAlertCircle className="alert-icon-svg" />
          </div>
          <div className="alert-details">
            <p className="alert-text">{t.outOfStock}</p>
            <span className="alert-subtext">{t.outOfStockSub}</span>
          </div>
          <div className="alert-tooltip">
            <p className="tooltip-title" style={{ fontWeight: 'bold', marginBottom: '6px', color: '#f43f5e' }}>
              {lang === "vi" ? "Đầu sách hết kho:" : "Out of stock titles:"}
            </p>
            <div style={{ whiteSpace: 'pre-line', lineHeight: '1.4' }}>
              {loading
                ? (lang === "vi" ? "Đang tải..." : "Loading...")
                : outOfStock.length > 0
                  ? outOfStock.map((b, i) => `${i + 1}. ${lang === "vi" ? b.titleVi : b.titleEn}`).join("\n")
                  : t.outOfStockTooltip
              }
            </div>
          </div>
        </div>

        <div className="alert-list-item">
          <div className="alert-icon-circle orange-alert">
            <IconRefreshClock className="alert-icon-svg" />
          </div>
          <div className="alert-details">
            <p className="alert-text">{t.maintenance}</p>
            <span className="alert-subtext">{t.maintenanceSub}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutOfStock;

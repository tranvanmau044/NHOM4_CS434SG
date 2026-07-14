import React from 'react';
import { IconClock } from '../Icons';

const Skeleton = ({ width = "100%", height = "20px", className = "" }) => (
  <div
    className={`skeleton-box ${className}`}
    style={{ width, height, borderRadius: "6px", background: "linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%)", backgroundSize: "400% 100%", animation: "shimmer 1.4s infinite" }}
  />
);

const RecentLogs = ({ stats, loading, t, lang, navigateTo }) => {
  const recentLogs = stats?.recentLogs ?? [];

  return (
    <div className="right-grid-column">
      <div className="chart-card system-log-card">
        <div className="card-header timeline-header">
          <h3 className="card-title">{t.systemLogTitle}</h3>
          <IconClock className="header-log-icon" />
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {loading
            ? [1,2,3,4].map(i => (
                <div key={i} className="timeline-event">
                  <div className="timeline-marker blue-marker"></div>
                  <div className="timeline-event-content">
                    <Skeleton height="14px" width="70%" />
                    <Skeleton height="12px" width="90%" className="mt-1" />
                    <Skeleton height="10px" width="40%" className="mt-1" />
                  </div>
                </div>
              ))
            : recentLogs.length > 0
              ? recentLogs.map((log, i) => {
                  const markerColors = ["blue-marker","gray-marker","red-marker","purple-marker"];
                  return (
                    <div key={log.id || i} className="timeline-event">
                      <div className={`timeline-marker ${markerColors[i % 4]}`}></div>
                      <div className="timeline-event-content">
                        <h4 className="event-title">{lang === "vi" ? log.typeNameVi : log.typeNameEn}</h4>
                        <p className="event-desc">{lang === "vi" ? log.detailsVi : log.detailsEn}</p>
                        <span className="event-time">{log.time} — {log.date}</span>
                      </div>
                    </div>
                  );
                })
              : [t.event1Title, t.event2Title, t.event3Title, t.event4Title].map((title, i) => {
                  const colors = ["blue-marker","gray-marker","red-marker","purple-marker"];
                  const descs  = [t.event1Desc, t.event2Desc, t.event3Desc, t.event4Desc];
                  const times  = [t.event1Time, t.event2Time, t.event3Time, t.event4Time];
                  return (
                    <div key={i} className="timeline-event">
                      <div className={`timeline-marker ${colors[i]}`}></div>
                      <div className="timeline-event-content">
                        <h4 className="event-title">{title}</h4>
                        <p className="event-desc">{descs[i]}</p>
                        <span className="event-time">{times[i]}</span>
                      </div>
                    </div>
                  );
                })
          }
        </div>

        <div className="timeline-footer">
          <button className="view-full-log-btn" onClick={() => navigateTo && navigateTo("system-log")}>
            <span>{t.viewAllLog}</span>
            <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentLogs;

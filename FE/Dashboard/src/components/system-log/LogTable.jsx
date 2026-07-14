import React from 'react';
import { IconGlobe, IconWarning, IconBook, IconUserPlus, IconInfo } from '../Icons';
import LogDetailTooltip from '../LogDetailTooltip';

const SkeletonRow = () => (
  <tr className="skeleton-tr">
    {[180, 120, 150, 220, 90, 40].map((w, i) => (
      <td key={i}>
        <div style={{ width: `${w}px`, height: "14px", borderRadius: "4px", background: "linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%)", backgroundSize: "400% 100%", animation: "shimmer 1.4s infinite" }} />
      </td>
    ))}
  </tr>
);

const TYPE_META = {
  borrow:   { cls: "blue-theme",   Icon: IconGlobe },
  return:   { cls: "red-theme",    Icon: IconWarning },
  update:   { cls: "orange-theme", Icon: IconBook },
  register: { cls: "purple-theme", Icon: IconUserPlus },
};

const STATUS_META = {
  success: { cls: "status-green",  dot: "green-dot",  label: (t) => t.statusSuccess },
  done:    { cls: "status-blue",   dot: "blue-dot",   label: (t) => t.statusDone },
  fine:    { cls: "status-yellow", dot: "yellow-dot", label: (t) => t.statusFine },
};

const LogTable = ({ t, lang, loading, records, ITEMS_PER_PAGE }) => {
  return (
    <table className="log-data-table">
      <thead>
        <tr>
          <th>{t.colTime}</th>
          <th>{t.colType}</th>
          <th>{t.colEntity}</th>
          <th>{t.colDetails}</th>
          <th>{t.colStatus}</th>
          <th>{t.colAction}</th>
        </tr>
      </thead>
      <tbody>
        {loading
          ? Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => <SkeletonRow key={i} />)
          : records.map((rec, index) => {
              const typeMeta   = TYPE_META[rec.type]   || TYPE_META.borrow;
              const statusMeta = STATUS_META[rec.status] || STATUS_META.success;
              const TypeIcon   = typeMeta.Icon;

              return (
                <tr key={rec.id || index}>
                  <td>
                    <div className="time-cell">
                      <span className="time-val">{rec.time}</span>
                      <span className="date-val">{rec.date}</span>
                    </div>
                  </td>
                  <td>
                    <div className="type-cell">
                      <div className={`type-icon-circle ${typeMeta.cls}`}>
                        <TypeIcon className="type-icon-svg" />
                      </div>
                      <span className="type-text">{lang === "vi" ? rec.typeNameVi : rec.typeNameEn}</span>
                    </div>
                  </td>
                  <td>
                    <div className="entity-cell">
                      <span className="entity-name">{rec.name}</span>
                      <span className="entity-id">{lang === "vi" ? rec.entityIdVi : rec.entityIdEn}</span>
                    </div>
                  </td>
                  <td>
                    <div className="details-cell">
                      <span className="details-main">{lang === "vi" ? rec.detailsVi : rec.detailsEn}</span>
                      {(lang === "vi" ? rec.detailsSubVi : rec.detailsSubEn) && (
                        <span className="details-sub">{lang === "vi" ? rec.detailsSubVi : rec.detailsSubEn}</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill ${statusMeta.cls}`}>
                      <span className={`status-dot ${statusMeta.dot}`}></span>
                      <span>{statusMeta.label(t)}</span>
                    </span>
                  </td>
                  <td>
                    <LogDetailTooltip rec={rec} lang={lang}>
                      <IconInfo className="action-info-btn" />
                    </LogDetailTooltip>
                  </td>
                </tr>
              );
            })
        }
      </tbody>
    </table>
  );
};

export default LogTable;

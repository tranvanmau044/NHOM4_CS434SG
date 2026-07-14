import React from 'react';

const GenreDistribution = ({ t }) => {
  return (
    <div className="chart-card sub-card genre-donut-card">
      <h3 className="card-title select-title">{t.genreDist}</h3>
      <div className="donut-content">
        <div className="svg-donut-wrapper">
          <svg viewBox="0 0 100 100" className="donut-svg">
            <circle cx="50" cy="50" r="38" stroke="#e2e8f0" strokeWidth="12" fill="none" />
            <circle cx="50" cy="50" r="38" stroke="#0f52d6" strokeWidth="12" fill="none" strokeDasharray="83.56 238.76" strokeDashoffset="0" transform="rotate(-90 50 50)" strokeLinecap="round" />
            <circle cx="50" cy="50" r="38" stroke="#10b981" strokeWidth="12" fill="none" strokeDasharray="47.75 238.76" strokeDashoffset="-83.56" transform="rotate(-90 50 50)" strokeLinecap="round" />
            <circle cx="50" cy="50" r="38" stroke="#f59e0b" strokeWidth="12" fill="none" strokeDasharray="35.81 238.76" strokeDashoffset="-131.31" transform="rotate(-90 50 50)" strokeLinecap="round" />
            <circle cx="50" cy="50" r="38" stroke="#8b5cf6" strokeWidth="12" fill="none" strokeDasharray="35.81 238.76" strokeDashoffset="-167.12" transform="rotate(-90 50 50)" strokeLinecap="round" />
            <circle cx="50" cy="50" r="38" stroke="#ec4899" strokeWidth="12" fill="none" strokeDasharray="23.88 238.76" strokeDashoffset="-202.93" transform="rotate(-90 50 50)" strokeLinecap="round" />
            <circle cx="50" cy="50" r="38" stroke="#f43f5e" strokeWidth="12" fill="none" strokeDasharray="11.94 238.76" strokeDashoffset="-226.81" transform="rotate(-90 50 50)" strokeLinecap="round" />
          </svg>
          <div className="donut-center-text"><span className="donut-percentage">100%</span></div>
        </div>
        <ul className="genre-legend" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px' }}>
          {[
            { dot: "blue-dot",   label: t.science },
            { dot: "green-dot",  label: t.literature },
            { dot: "orange-dot", label: t.historyGenre },
            { dot: "purple-dot", label: t.technology },
            { dot: "pink-dot",   label: t.art },
            { dot: "rose-dot",   label: t.philosophy },
          ].map(({ dot, label }) => (
            <li key={dot} className="genre-legend-item">
              <span className={`legend-dot ${dot}`}></span>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default GenreDistribution;

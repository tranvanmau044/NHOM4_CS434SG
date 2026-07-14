import React, { useState } from 'react';

const ActivityChart = ({ chartData, t }) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  return (
    <div className="chart-card activity-chart-card">
      <div className="card-header">
        <h3 className="card-title">{t.trendsStats}</h3>
        <div className="chart-legends">
          <div className="legend-item"><span className="legend-dot blue-dot"></span><span>{t.borrows}</span></div>
          <div className="legend-item"><span className="legend-dot gray-dot"></span><span>{t.average}</span></div>
        </div>
      </div>
      <div className="chart-wrapper" style={{ position: 'relative', overflowX: 'auto', paddingBottom: '20px', minHeight: '320px', display: 'flex', alignItems: 'center' }}>
        {(() => {
          const rawBorrows = chartData?.borrows?.slice(0, 6) ?? [12, 25, 18, 30, 22, 28];
          const maxVal = Math.max(...rawBorrows, 1);
          const monthLabels = ['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'];
          const xPoints = Array.from({length: 12}, (_, i) => 40 + i * (620 / 11));
          const scaleY = (val) => 240 - (val / maxVal) * 180;
          const yGridVals = [0, Math.round(maxVal / 2), maxVal];
          
          const activePoints = rawBorrows.map((val, i) => ({ x: xPoints[i], y: scaleY(val), val, label: monthLabels[i] }));
          
          const pathD = activePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
          const fillPathD = activePoints.length > 0 
            ? `${pathD} L ${activePoints[activePoints.length - 1].x} 240 L ${activePoints[0].x} 240 Z` 
            : '';

          return (
            <svg className="activity-svg" viewBox="0 0 700 280" style={{ overflow: 'visible', minWidth: '700px', height: '100%', width: '100%' }}
              onMouseLeave={() => setHoveredPoint(null)}>
              {/* Axes */}
              <line x1="40" y1="20" x2="40" y2="240" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="40" y1="240" x2="680" y2="240" stroke="#e2e8f0" strokeWidth="1" />
              
              {/* Y grid lines */}
              {yGridVals.map((v, i) => {
                const yPos = scaleY(v);
                return (
                  <g key={i}>
                    <line x1="40" y1={yPos} x2="680" y2={yPos} stroke="#f1f5f9" strokeWidth="1.5" strokeDasharray={i > 0 ? '6 6' : '0'} />
                    <text x="34" y={yPos + 4} textAnchor="end" className="chart-label-text">{v}</text>
                  </g>
                );
              })}
              
              {/* Area fill */}
              {fillPathD && (
                <>
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0f52d6" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#0f52d6" stopOpacity="0.0" />
                    </linearGradient>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>
                  <path d={fillPathD} fill="url(#chartGrad)" />
                </>
              )}
              
              {/* Line */}
              {pathD && (
                <path d={pathD} fill="none" stroke="#0f52d6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
              )}
              
              {/* Data points */}
              {activePoints.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="5.5" fill="#fff" stroke="#0f52d6" strokeWidth="2.5"
                  style={{ cursor: 'pointer', transition: 'r 0.2s' }}
                  onMouseEnter={(e) => {
                    e.target.setAttribute('r', '7.5');
                    setHoveredPoint({ x: p.x, y: p.y, month: p.label, value: p.val });
                  }}
                  onMouseLeave={(e) => e.target.setAttribute('r', '5.5')}
                />
              ))}
              
              {/* X labels (1-12) */}
              {xPoints.map((x, i) => (
                <text key={i} x={x} y="220" textAnchor="middle" className="chart-label-text">{monthLabels[i]}</text>
              ))}
              
              {/* Hover tooltip */}
              {hoveredPoint && (
                <foreignObject
                  x={hoveredPoint.x - 70}
                  y={hoveredPoint.y - 52}
                  width="140"
                  height="40"
                  style={{ overflow: 'visible', pointerEvents: 'none' }}>
                  <div xmlns="http://www.w3.org/1999/xhtml" style={{
                    background: '#0f172a', color: '#f8fafc', borderRadius: '8px',
                    padding: '6px 12px', fontSize: '0.85rem', fontWeight: 600,
                    textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                    whiteSpace: 'nowrap'
                  }}>
                    {hoveredPoint.month}: {hoveredPoint.value} lượt
                  </div>
                </foreignObject>
              )}
            </svg>
          );
        })()}
      </div>
    </div>
  );
};

export default ActivityChart;

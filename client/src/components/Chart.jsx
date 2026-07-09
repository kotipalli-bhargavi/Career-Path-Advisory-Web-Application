import React from 'react';
import './Chart.css';

export function BarChart({ data }) {
  // data: object e.g., { mpc: 85, bipc: 40, ... }
  if (!data) return null;

  const entries = Object.entries(data).map(([key, val]) => ({
    label: key.toUpperCase(),
    value: val
  }));

  const maxValue = Math.max(...entries.map(e => e.value), 100);

  return (
    <div className="bar-chart-container">
      <div className="bar-chart-grid">
        {entries.map((entry) => {
          const percent = (entry.value / maxValue) * 100;
          return (
            <div key={entry.label} className="bar-column">
              <div className="bar-track">
                <div 
                  className={`bar-fill bar-${entry.label.toLowerCase()}`} 
                  style={{ height: `${percent}%` }}
                  title={`${entry.label}: ${entry.value}% Match`}
                >
                  <span className="bar-value">{entry.value}%</span>
                </div>
              </div>
              <span className="bar-label">{entry.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DonutChart({ data }) {
  // data: object e.g., { mpc: 12, bipc: 5, ... }
  if (!data) return null;

  const total = Object.values(data).reduce((a, b) => a + b, 0);
  const colors = {
    mpc: '#3b82f6',
    bipc: '#10b981',
    mec: '#8b5cf6',
    cec: '#fbbf24',
    hec: '#ec4899',
    diploma: '#f97316',
    iti: '#6b7280'
  };

  const entries = Object.entries(data).map(([key, val]) => ({
    label: key.toUpperCase(),
    value: val,
    color: colors[key] || '#3b82f6'
  })).filter(e => e.value > 0);

  if (total === 0) {
    return <p className="text-center text-muted py-6">No data registered yet.</p>;
  }

  // Generate SVG circles for donut segments
  let accumulatedPercent = 0;
  const segments = entries.map((entry) => {
    const percent = (entry.value / total) * 100;
    const strokeDasharray = `${percent} ${100 - percent}`;
    const strokeDashoffset = 100 - accumulatedPercent + 25; // 25 is rotation offset to start from top
    accumulatedPercent += percent;

    return {
      ...entry,
      strokeDasharray,
      strokeDashoffset
    };
  });

  return (
    <div className="donut-chart-container">
      <div className="donut-svg-wrapper">
        <svg viewBox="0 0 42 42" className="donut-svg">
          <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="var(--border-color)" strokeWidth="4"></circle>
          {segments.map((seg, idx) => (
            <circle 
              key={idx}
              cx="21" 
              cy="21" 
              r="15.91549430918954" 
              fill="transparent" 
              stroke={seg.color} 
              strokeWidth="4.2" 
              strokeDasharray={seg.strokeDasharray} 
              strokeDashoffset={seg.strokeDashoffset}
              title={`${seg.label}: ${seg.value} Students`}
            ></circle>
          ))}
        </svg>
        <div className="donut-center-label">
          <p className="donut-total-count">{total}</p>
          <p className="donut-total-text">Quiz Takers</p>
        </div>
      </div>

      <div className="donut-legend">
        {entries.map((seg, idx) => {
          const pct = ((seg.value / total) * 100).toFixed(1);
          return (
            <div key={idx} className="legend-item">
              <span className="legend-dot" style={{ backgroundColor: seg.color }}></span>
              <span className="legend-label">{seg.label}</span>
              <span className="legend-value">{seg.value} ({pct}%)</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

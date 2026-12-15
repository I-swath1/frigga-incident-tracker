import React from 'react';

export default function StatsBar({ stats }) {
  const cards = [
    { label: 'Total Incidents', value: stats.Total || 0, color: '#38bdf8' },
    { label: 'Investigating', value: stats.Investigating || 0, color: '#f87171' },
    { label: 'Identified', value: stats.Identified || 0, color: '#fbbf24' },
    { label: 'Monitoring', value: stats.Monitoring || 0, color: '#a78bfa' },
    { label: 'Resolved', value: stats.Resolved || 0, color: '#34d399' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '14px', marginBottom: '24px' }}>
      {cards.map((c) => (
        <div key={c.label} style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '10px', padding: '16px' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{c.label}</div>
          <div style={{ fontSize: '28px', fontWeight: '700', color: c.color, marginTop: '6px' }}>{c.value}</div>
        </div>
      ))}
    </div>
  );
}

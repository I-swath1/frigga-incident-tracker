import React, { useState } from 'react';

const STATUSES = ['Investigating', 'Identified', 'Monitoring', 'Resolved'];

const SEVERITY_COLORS = {
  Low: { bg: '#064e3b', text: '#6ee7b7' },
  Medium: { bg: '#78350f', text: '#fcd34d' },
  High: { bg: '#7c2d12', text: '#fdba74' },
  Critical: { bg: '#7f1d1d', text: '#fca5a5' },
};

export default function IncidentCard({ incident, onUpdate, onDelete }) {
  const [status, setStatus] = useState(incident.status);
  const [notes, setNotes] = useState(incident.resolutionNotes || '');
  const [saving, setSaving] = useState(false);

  const sevStyle = SEVERITY_COLORS[incident.severity] || SEVERITY_COLORS.Medium;

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(incident._id, { status, resolutionNotes: notes });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '18px', marginBottom: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{ background: sevStyle.bg, color: sevStyle.text, padding: '3px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: '600' }}>
              {incident.severity}
            </span>
            <span style={{ background: '#334155', color: '#cbd5e1', padding: '3px 10px', borderRadius: '999px', fontSize: '12px' }}>
              {incident.serviceName}
            </span>
            <span style={{ fontSize: '12px', color: '#64748b' }}>
              {new Date(incident.createdAt).toLocaleString()}
            </span>
          </div>
          <h3 style={{ margin: '0 0 6px 0', fontSize: '16px', color: '#f8fafc' }}>{incident.title}</h3>
          <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#cbd5e1', lineHeight: '1.5' }}>{incident.description}</p>
        </div>

        <button
          onClick={() => onDelete(incident._id)}
          style={{ background: 'transparent', border: '1px solid #475569', color: '#94a3b8', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}
        >
          Delete
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr auto', gap: '10px', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid #334155' }}>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ padding: '8px 10px', background: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
        >
          {STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
        </select>

        <input
          type="text"
          placeholder="Add resolution or mitigation notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={{ padding: '8px 10px', background: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
        />

        <button
          onClick={handleSave}
          disabled={saving}
          style={{ padding: '8px 14px', background: '#059669', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}
        >
          {saving ? 'Saving...' : 'Update'}
        </button>
      </div>
    </div>
  );
}

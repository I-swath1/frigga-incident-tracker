import React, { useState } from 'react';

const SERVICES = ['Auth Service', 'Database Cluster', 'API Gateway', 'CI/CD Pipeline', 'Storage Bucket'];
const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];

export default function IncidentForm({ onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    serviceName: 'API Gateway',
    severity: 'Medium',
    description: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.title.trim().length < 5) {
      setError('Title must be at least 5 characters.');
      return;
    }
    if (!form.description.trim()) {
      setError('Description is required.');
      return;
    }
    try {
      setSubmitting(true);
      await onSubmit(form);
      setForm({ title: '', serviceName: 'API Gateway', severity: 'Medium', description: '' });
    } catch (err) {
      setError(err.response?.data?.details?.join(', ') || err.response?.data?.error || 'Failed to log incident');
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    background: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '8px',
    color: '#f8fafc',
    fontSize: '14px',
    boxSizing: 'border-box',
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '20px' }}>
      <h2 style={{ margin: '0 0 16px 0', fontSize: '18px', color: '#f8fafc' }}>Log New Cloud Incident</h2>
      {error && (
        <div style={{ background: '#450a0a', border: '1px solid #dc2626', color: '#fca5a5', padding: '10px', borderRadius: '8px', fontSize: '13px', marginBottom: '14px' }}>
          {error}
        </div>
      )}
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontSize: '13px', color: '#94a3b8', marginBottom: '6px' }}>Incident Title *</label>
        <input
          type="text"
          placeholder="e.g., Elevated 502 errors on East-1 Gateway"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={inputStyle}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '13px', color: '#94a3b8', marginBottom: '6px' }}>Affected Service</label>
          <select value={form.serviceName} onChange={(e) => setForm({ ...form, serviceName: e.target.value })} style={inputStyle}>
            {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '13px', color: '#94a3b8', marginBottom: '6px' }}>Severity</label>
          <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })} style={inputStyle}>
            {SEVERITIES.map((sev) => <option key={sev} value={sev}>{sev}</option>)}
          </select>
        </div>
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '13px', color: '#94a3b8', marginBottom: '6px' }}>Root Cause / Impact Description *</label>
        <textarea
          rows="3"
          placeholder="Describe affected endpoints, latency spikes, or error logs..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          style={inputStyle}
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        style={{ width: '100%', padding: '11px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}
      >
        {submitting ? 'Logging Incident...' : '+ Create Incident'}
      </button>
    </form>
  );
}

import React, { useEffect, useState } from 'react';
import { fetchIncidents, fetchStats, createIncident, updateIncident, deleteIncident } from './api/incidentApi';
import StatsBar from './components/StatsBar';
import IncidentForm from './components/IncidentForm';
import IncidentCard from './components/IncidentCard';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState({});
  const [filters, setFilters] = useState({ status: '', severity: '' });
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [incRes, statRes] = await Promise.all([fetchIncidents(filters), fetchStats()]);
      setIncidents(incRes.data.data || []);
      setStats(statRes.data || {});
    } catch (err) {
      console.error('Error loading incidents:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filters]);

  const handleCreate = async (payload) => {
    await createIncident(payload);
    await loadData();
  };

  const handleUpdate = async (id, payload) => {
    await updateIncident(id, payload);
    await loadData();
  };

  const handleDelete = async (id) => {
    await deleteIncident(id);
    await loadData();
  };

  return (
    <div style={{ maxWidth: '1150px', margin: '0 auto', padding: '28px 20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>PulseOps — Cloud Incident & Health Tracker</h1>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#94a3b8' }}>Real-time service outage tracking, severity triage, and resolution logs</p>
        </div>
        <span style={{ background: '#064e3b', color: '#34d399', padding: '6px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: '600' }}>
          ● API Connected
        </span>
      </header>

      <StatsBar stats={stats} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'start' }}>
        <IncidentForm onSubmit={handleCreate} />

        <div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              style={{ padding: '8px 12px', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc', fontSize: '13px' }}
            >
              <option value="">All Statuses</option>
              <option value="Investigating">Investigating</option>
              <option value="Identified">Identified</option>
              <option value="Monitoring">Monitoring</option>
              <option value="Resolved">Resolved</option>
            </select>

            <select
              value={filters.severity}
              onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
              style={{ padding: '8px 12px', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc', fontSize: '13px' }}
            >
              <option value="">All Severities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          {loading ? (
            <div style={{ color: '#94a3b8', padding: '20px' }}>Loading incident feed...</div>
          ) : incidents.length === 0 ? (
            <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '28px', textAlign: 'center', color: '#94a3b8' }}>
              No incidents match your current filter. Log one on the left to get started!
            </div>
          ) : (
            incidents.map((inc) => (
              <IncidentCard key={inc._id} incident={inc} onUpdate={handleUpdate} onDelete={handleDelete} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

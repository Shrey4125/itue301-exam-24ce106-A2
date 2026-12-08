import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
const ACTION_LABELS = {
  booked: 'Mark in transit',
  'in-transit': 'Mark out for delivery',
  'out-for-delivery': 'Mark delivered'
};

function formatStatus(status) {
  return status.replaceAll('-', ' ');
}

export default function AgentPanel() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const [filter, setFilter] = useState('All');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const loadQueue = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`${API_URL}/api/v1/parcels/agent/queue`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal
        });
        const data = await response.json();
        if (response.status === 401) {
          logout();
          navigate('/', { replace: true });
          return;
        }
        if (!response.ok) throw new Error(data.message || 'Unable to load the parcel queue.');
        setParcels(data.parcels || []);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Unable to load the parcel queue.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    loadQueue();
    return () => controller.abort();
  }, [token, logout, navigate]);

  const advanceParcel = async parcel => {
    const nextStatus = FLOW[FLOW.indexOf(parcel.status) + 1];
    if (!nextStatus) return;
    setUpdatingId(parcel._id);
    setActionError('');
    setNotice('');
    try {
      const response = await fetch(`${API_URL}/api/v1/parcels/${parcel._id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: nextStatus })
      });
      const data = await response.json();
      if (response.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      if (!response.ok) throw new Error(data.message || 'Unable to update parcel status.');
      setParcels(current => current.map(item => item._id === parcel._id
        ? { ...item, status: data.parcel.status }
        : item));
      setNotice(`${parcel.trackingId} updated to ${formatStatus(data.parcel.status)}.`);
    } catch (err) {
      setActionError(err.message || 'Unable to update parcel status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered = filter === 'All' ? parcels : parcels.filter(parcel => parcel.status === filter);

  return <main className="page">
    <header className="page-heading">
      <div>
        <p className="page-kicker">OPERATIONS</p>
        <h1>Agent panel</h1>
        <p className="page-description">Review shipments and move each delivery to its next status.</p>
      </div>
    </header>
    <div className="toolbar">
      <div className="toolbar-copy">
        <strong>Parcel queue</strong>
        <span>{parcels.length} {parcels.length === 1 ? 'shipment' : 'shipments'} to review</span>
      </div>
      <label className="field-label">Filter by status
        <select className="filter-select" value={filter} onChange={event => setFilter(event.target.value)}>
          {['All', ...FLOW, 'cancelled'].map(status => <option key={status}>{status}</option>)}
        </select>
      </label>
    </div>
    {error && <p className="alert-error" role="alert">{error}</p>}
    {actionError && <p className="alert-error" role="alert">{actionError}</p>}
    {notice && <p className="success-message" role="status">{notice}</p>}
    {loading && <div className="loading-state">Loading parcel queue…</div>}
    {!loading && !error && filtered.length === 0 && <div className="empty-state">
      <span className="empty-icon" aria-hidden="true">□</span>
      <strong>{parcels.length ? 'No parcels match this filter' : 'The queue is empty'}</strong>
      <span>{parcels.length ? 'Choose another status to see more shipments.' : 'New customer bookings will appear here.'}</span>
    </div>}
    {!loading && !error && filtered.length > 0 && <div className="agent-parcel-list">
      {filtered.map(parcel => {
        const nextStatus = FLOW[FLOW.indexOf(parcel.status) + 1];
        return <article className="agent-parcel" key={parcel._id}>
          <div className="agent-parcel-header">
            <div>
              <span className="detail-label">Tracking ID</span>
              <strong className="tracking-code">{parcel.trackingId}</strong>
            </div>
            <span className={`status-pill ${parcel.status}`}>{formatStatus(parcel.status)}</span>
          </div>
          <div className="agent-parcel-details">
            <div><span className="detail-label">Destination</span><span className="detail-value">{parcel.destinationCity}</span></div>
            <div><span className="detail-label">Customer</span><span className="detail-value">{parcel.customerId?.name || 'Customer'}</span></div>
            <div><span className="detail-label">Origin hub</span><span className="detail-value">{parcel.originHubId?.name || '—'}</span></div>
            <div><span className="detail-label">Service</span><span className="detail-value">{parcel.serviceType}</span></div>
          </div>
          <div className="agent-parcel-footer">
            <span>{parcel.weightKg} kg · ₹{parcel.charge}</span>
            {nextStatus
              ? <button className="primary-button agent-action" onClick={() => advanceParcel(parcel)} disabled={Boolean(updatingId)}>
                {updatingId === parcel._id ? 'Updating…' : ACTION_LABELS[parcel.status]}
              </button>
              : <span className="agent-complete">{parcel.status === 'cancelled' ? 'Cancelled' : 'Delivery complete'}</span>}
          </div>
        </article>;
      })}
    </div>}
  </main>;
}

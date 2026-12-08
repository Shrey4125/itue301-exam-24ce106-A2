import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ParcelCard from '../components/ParcelCard';
import { useAuth } from '../components/AuthContext';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export default function MyParcelsPage() {
  const { token, logout } = useAuth(); const navigate = useNavigate();
  const [parcels, setParcels] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(false); const [filter, setFilter] = useState('All');
  useEffect(() => {
    fetch(`${API_URL}/api/v1/parcels/my`, { headers: { Authorization: `Bearer ${token}` } }).then(async response => {
      const data = await response.json();
      if (response.status === 401) { logout(); navigate('/'); throw new Error('Unauthorized'); }
      if (!response.ok) throw new Error(data.message || 'Load failed'); setParcels(data.parcels || []);
    }).catch(() => setError(true)).finally(() => setLoading(false));
  }, [token, logout, navigate]);
  const cancelParcel = async trackingId => {
    const parcel = parcels.find(p => p.trackingId === trackingId);
    const response = await fetch(`${API_URL}/api/v1/parcels/${parcel._id}/cancel`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}` } });
    const data = await response.json(); if (response.ok) setParcels(current => current.map(p => p._id === parcel._id ? data.parcel : p));
  };
  const filtered = filter === 'All' ? parcels : parcels.filter(p => p.status === filter);
  return <main className="page">
    <header className="page-heading">
      <div><p className="page-kicker">YOUR SHIPMENTS</p><h1>My parcels</h1><p className="page-description">Keep an eye on every delivery, from booking to doorstep.</p></div>
    </header>
    <div className="toolbar">
      <div className="toolbar-copy"><strong>Parcel activity</strong><span>{parcels.length} {parcels.length === 1 ? 'shipment' : 'shipments'} in your account</span></div>
      <label className="field-label">Filter by status<select className="filter-select" value={filter} onChange={e => setFilter(e.target.value)}>
        {['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'].map(v => <option key={v}>{v}</option>)}</select></label>
    </div>
    {loading && <div className="loading-state">Loading your parcel activity…</div>}
    {error && <p className="alert-error">Unable to load your parcels. Please try again.</p>}
    {!loading && !error && filtered.length === 0 && <div className="empty-state"><span className="empty-icon">□</span><strong>{parcels.length ? 'No parcels match this filter' : 'No parcels yet'}</strong><span>{parcels.length ? 'Choose another status to see more shipments.' : 'Your bookings will appear here once you send your first parcel.'}</span></div>}
    {!loading && !error && filtered.length > 0 && <div className="grid">{filtered.map(p => <ParcelCard key={p._id} trackingId={p.trackingId} destinationCity={p.destinationCity} weightKg={p.weightKg} serviceType={p.serviceType} status={p.status} charge={p.charge} onCancel={cancelParcel} />)}</div>}
  </main>;
}

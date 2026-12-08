import { useEffect, useState } from 'react';
import { useAuth } from '../components/AuthContext';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export default function BookParcelPage() {
  const { token } = useAuth();
  const [hubs, setHubs] = useState([]); const [originHubId, setOriginHubId] = useState(''); const [destinationCity, setDestinationCity] = useState('');
  const [weight, setWeight] = useState(''); const [serviceType, setServiceType] = useState('standard'); const [trackingId, setTrackingId] = useState(''); const [error, setError] = useState('');
  const weightNumber = Number(weight) || 0;
  let estimate = 50 + 20 * weightNumber; if (serviceType === 'express') estimate *= 1.5; estimate = Math.round(estimate);
  useEffect(() => { fetch(`${API_URL}/api/v1/hubs`).then(r => r.json()).then(data => setHubs(data.hubs || [])).catch(() => setHubs([])); }, []);
  const submit = async event => {
    event.preventDefault(); setError(''); setTrackingId('');
    try {
      const response = await fetch(`${API_URL}/api/v1/parcels`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ originHubId, destinationCity, weightKg: weightNumber, serviceType }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.message || 'Unable to book parcel'); setTrackingId(data.parcel.trackingId);
    } catch (err) { setError(err.message); }
  };
  return <main className="page">
    <header className="page-heading">
      <div><p className="page-kicker">NEW SHIPMENT</p><h1>Book a parcel</h1><p className="page-description">Share a few details and we’ll get it on its way.</p></div>
    </header>
    <div className="booking-layout">
      <section className="panel booking-panel">
        <h2 className="panel-title">Delivery details</h2>
        <p className="panel-subtitle">Choose an operational hub and tell us where your parcel is going.</p>
        <form className="form" onSubmit={submit}>
          <div className="form-grid">
            <label className="wide">Origin hub<select value={originHubId} onChange={e => setOriginHubId(e.target.value)} required><option value="">Select an origin hub</option>
              {hubs.filter(h => h.isOperational).map(h => <option key={h._id} value={h._id}>{h.name} · {h.city}</option>)}</select></label>
            <label className="wide">Destination city<input placeholder="e.g. Vadodara" value={destinationCity} onChange={e => setDestinationCity(e.target.value)} required /></label>
            <label>Parcel weight (kg)<input type="number" min="0.1" max="30" step="0.1" placeholder="0.0" value={weight} onChange={e => setWeight(e.target.value)} required /></label>
            <label>Delivery speed<select value={serviceType} onChange={e => setServiceType(e.target.value)}><option value="standard">Standard</option><option value="express">Express</option></select></label>
            <div className="wide">
              {error && <p className="alert-error" role="alert">{error}</p>}
              {trackingId && <div className="tracking-result">Parcel booked successfully<strong>{trackingId}</strong></div>}
            </div>
            <button className="primary-button wide" type="submit">Confirm booking <span aria-hidden="true">→</span></button>
          </div>
        </form>
      </section>
      <aside className="panel charge-panel">
        <p className="page-kicker">PRICE SUMMARY</p>
        <h2>Estimated delivery charge</h2>
        <p className="charge-amount">₹{estimate}</p>
        <p className="charge-caption">Final charge is confirmed when you book.</p>
        <div className="charge-divider" />
        <div className="charge-line"><span>Service</span><strong>{serviceType === 'express' ? 'Express' : 'Standard'}</strong></div>
        <div className="charge-line" style={{ marginTop: 13 }}><span>Weight</span><strong>{weightNumber ? `${weightNumber} kg` : '—'}</strong></div>
        <p className="charge-rule">Standard: ₹50 base + ₹20 per kg. Express deliveries are charged at 1.5×.</p>
      </aside>
    </div>
  </main>;
}

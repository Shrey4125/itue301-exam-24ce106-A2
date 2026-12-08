export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return <article className="parcel-card">
    <div className="card-head"><strong className="tracking-code">{trackingId}</strong>{serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
      <span className={`status-pill ${status}`}>{status}</span></div>
    <div className="parcel-details">
      <div><span className="detail-label">Destination</span><span className="detail-value">{destinationCity}</span></div>
      <div><span className="detail-label">Weight</span><span className="detail-value">{weightKg} kg</span></div>
      <div><span className="detail-label">Service</span><span className="detail-value">{serviceType}</span></div>
      <div><span className="detail-label">Charge</span><span className="detail-value charge">₹{charge}</span></div>
    </div>
    {status === 'booked' && <button onClick={() => onCancel(trackingId)}>Cancel</button>}
  </article>;
}

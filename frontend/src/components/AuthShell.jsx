export default function AuthShell({ title, highlight, description, children }) {
  return <main className="auth-layout">
    <section className="auth-story">
      <div className="story-content">
        <span className="eyebrow"><span className="eyebrow-dot" /> COURIER, WITHOUT THE GUESSWORK</span>
        <h1>{title}<br /><span>{highlight}</span></h1>
        <p className="story-copy">{description}</p>
        <div className="route-card" aria-label="Illustration of a parcel moving from hub to destination">
          <div className="route-top"><strong>Your delivery journey</strong><span>LIVE TRACKING</span></div>
          <div className="route-map"><span className="route-line" /><span className="route-stop" /><span className="route-stop" /></div>
          <div className="route-labels"><span>Origin hub</span><span>Destination</span></div>
        </div>
      </div>
    </section>
    <section className="auth-panel">{children}</section>
  </main>;
}

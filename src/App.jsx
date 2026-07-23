import { useState, useEffect } from 'react';
import { HOUSE_DATA } from './houseConfig';
import './App.css';

function App() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    HOUSE_DATA.gallery.forEach((item) => {
      const img = new Image();
      img.src = item.url;
    });
  }, []);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev === HOUSE_DATA.gallery.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? HOUSE_DATA.gallery.length - 1 : prev - 1));
  };

  return (
    <div className="house-app">
      {/* GALLERY SECTION */}
      <section className="carousel">
        {HOUSE_DATA.gallery.map((item, index) => (
          <div
            key={index}
            className={`slide-image ${index === activeSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${item.url})` }}
          />
        ))}

        <div className="carousel-overlay">
          <div className="slide-counter">
            {activeSlide + 1} / {HOUSE_DATA.gallery.length}
          </div>

          <div className="carousel-nav">
            <button onClick={prevSlide} className="nav-btn">‹</button>
            <button onClick={nextSlide} className="nav-btn">›</button>
          </div>

          <div className="caption-box">
            {activeSlide === 0 ? (
              <div>
                <span className="rental-badge">FOR RENT / COMMERCIAL</span>
                <h1 className="main-address">{HOUSE_DATA.address}</h1>
              </div>
            ) : (
              <h2 className="image-description">{HOUSE_DATA.gallery[activeSlide].description}</h2>
            )}
          </div>
        </div>
      </section>

      <main className="details-container">

        {/* STATS ROW */}
        <div className="stats-row centered">
          <div className="stat"><strong>{HOUSE_DATA.stats.beds}</strong><span>Beds</span></div>
          <div className="stat"><strong>{HOUSE_DATA.stats.baths}</strong><span>Bath</span></div>
          <div className="stat"><strong>{HOUSE_DATA.stats.servicearea}</strong><span>Service Area</span></div>
        </div>

        {/* RENTAL SUMMARY CARD */}
        <section className="payment-summary">
          <div className="payment-card">
            <div className="payment-item">
              <span>Monthly Rent</span>
              <strong className="price-highlight">{HOUSE_DATA.monthlyRent} / mo</strong>
              <div className="status-tags">
                <small className="tag-green">Ready for Occupancy</small>
                <small className="tag-blue">Commercial Potential</small>
              </div>
            </div>

            <div className="payment-divider"></div>

            <div className="payment-item">
              <span>Terms</span>
              <strong style={{ fontSize: '1rem', color: '#fff' }}>{HOUSE_DATA.terms}</strong>
            </div>
          </div>

          <div className="payment-status">
            📍 Ideal for Commercial Use or Residential (Beside the Main Road)
          </div>
        </section>

        <section className="info-block">
          <section className="use-case-banner option-light">
            <div className="banner-content">
              <span className="banner-subheading">VERSATILE PROPERTY</span>

              <div className="check-badge-group">
                <div className="check-badge light-badge">
                  <span className="check-icon">✓</span>
                  <span className="badge-text">Business / Commercial Use</span>
                </div>

                <div className="check-badge light-badge">
                  <span className="check-icon">✓</span>
                  <span className="badge-text">Residential / Family Use</span>
                </div>
              </div>
            </div>
          </section>

          <div className="checklist-poster">
            {HOUSE_DATA.checklist.filter(i => i.included).map((item, index) => (
              <div key={index} className="badge">
                <span className="dot"></span> {item.label}
              </div>
            ))}
          </div>

          <section className="contact-card-v2">
  <div className="contact-badge">DIRECT INQUIRIES</div>
  <h3 className="contact-title">Schedule a Viewing Today</h3>
  <p className="contact-subtext">For inquiries and site visits, look for <strong>Jenny</strong></p>

  <a href="tel:+639062861045" className="call-btn-v2">
    <span className="phone-pulse">📞</span>
    <div className="btn-text-group">
      <span className="btn-label">CALL JENNY</span>
      <span className="btn-number">0906 286 1045</span>
    </div>
  </a>
</section>
        </section>
      </main>
    </div>
  );
}

export default App;

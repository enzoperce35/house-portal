import { useState, useEffect } from 'react';
import { HOUSE_DATA } from './houseConfig';
import './App.css';

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const emailRecipient = "onyoy2011@gmail.com"; // Change this!
  const emailSubject = encodeURIComponent(`Interested in Muntingpulo Property`);
  const emailBody = encodeURIComponent(`Hi, I'm interested in the property at ${HOUSE_DATA.address}. Is this still available? \n\n`);
  const emailLink = `mailto:${emailRecipient}?subject=${emailSubject}&body=${emailBody}`;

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
      {/* GALLERY SECTION (No Price Here) */}
      <section className="carousel">
        {/* We map through images so they all exist in the DOM, but only active is visible */}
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
            {activeSlide === 1 ? (
              <h1 className="main-address">{HOUSE_DATA.address}</h1>
            ) : (
              <h2 className="image-description">{HOUSE_DATA.gallery[activeSlide].description}</h2>
            )}
          </div>
        </div>
      </section>

      <main className="details-container">

        {/* STATS ROW */}
        <div className="stats-row">
          <div className="stat"><strong>{HOUSE_DATA.stats.beds}</strong><span>Beds</span></div>
          <div className="stat"><strong>{HOUSE_DATA.stats.baths}</strong><span>Bath</span></div>
          <div className="stat"><strong>{HOUSE_DATA.stats.floor}</strong><span>Floor</span></div>
          <div className="stat"><strong>{HOUSE_DATA.stats.lot}</strong><span>Lot Area</span></div>
        </div>

        {/* Add this inside the <main> container, before the description */}
        <section className="payment-summary">
          <div className="payment-card">
            <div className="payment-item">
              <span>Cash Out (to Owner)</span>
              <strong className="price-highlight">As low as 1.1M!</strong>
              <div className="status-tags">
                {HOUSE_DATA.payment.negotiable && <small className="tag-green">Slightly Negotiable</small>}
                <small className="tag-blue">Terms Available</small>
              </div>
            </div>

            <div className="payment-divider"></div>

            <div className="payment-item">
              <span>Monthly Amortization</span>
              <strong>{HOUSE_DATA.payment.monthlyAmortization}</strong>
              <div className="loan-meta">
                <small>13 Years to pay</small>
                <small>via {HOUSE_DATA.payment.financing}</small>
              </div>
            </div>
          </div>

          <div className="payment-status">
            ✅ {HOUSE_DATA.payment.amortizationPaid} already paid!
          </div>
        </section>

        <section className="info-block">
          {/* Replace the old description line with this */}
          <section className="description-section">

            <div className="description-card">
              <p className="description-text">{HOUSE_DATA.description}</p>
            </div>
          </section>

          <div className="checklist-poster">
            {HOUSE_DATA.checklist.filter(i => i.included).map((item, index) => (
              <div key={index} className="badge">
                <span className="dot"></span> {item.label}
              </div>
            ))}
          </div>

          <section className="contact-section">
            <div className="contact-header">
              <h3>Get in touch</h3>
              <p>For viewing or more details</p>
            </div>

            <div className="action-group">
              <a href={emailLink} className="primary-btn">
                📧 Email
              </a>
              <a href="tel:+639209422332" className="secondary-btn">
                📞 Call
              </a>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default App;

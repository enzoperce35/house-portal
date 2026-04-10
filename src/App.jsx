import { useState } from 'react';
import { HOUSE_DATA } from './houseConfig';
import './App.css';

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const emailRecipient = "onyoy2011@gmail.com"; // Change this!
  const emailSubject = encodeURIComponent(`Interested in ${HOUSE_DATA.address}`);
  const emailBody = encodeURIComponent(`Hi, I'm interested in the property at ${HOUSE_DATA.address}. Is this still available? \n\n`);
  const emailLink = `mailto:${emailRecipient}?subject=${emailSubject}&body=${emailBody}`;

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
        <div
          className="slide-image"
          style={{ backgroundImage: `url(${HOUSE_DATA.gallery[activeSlide].url})` }}
        >
          <div className="carousel-overlay">
            <div className="carousel-nav">
              <button onClick={prevSlide} className="nav-btn">‹</button>
              <button onClick={nextSlide} className="nav-btn">›</button>
            </div>

            <div className="caption-box">
              {activeSlide === 0 ? (
                <>
                  <h1 className="main-address">{HOUSE_DATA.address}</h1>
                  {/* Price only shows on the first slide */}
                  <p className="main-price">{HOUSE_DATA.price}</p>
                </>
              ) : (
                // Show description for all other slides
                <h2 className="image-description">{HOUSE_DATA.gallery[activeSlide].description}</h2>
              )}
            </div>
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

          <a href={emailLink} className="primary-btn">
            📧 SEND EMAIL INQUIRY
          </a>
        </section>
      </main>
    </div>
  );
}

export default App;

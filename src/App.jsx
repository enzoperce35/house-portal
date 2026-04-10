import { HOUSE_DATA } from './houseConfig';
import './App.css';

function App() {
  const posterItems = HOUSE_DATA.checklist.filter(item => item.included);
  const whatsappLink = `https://wa.me/${HOUSE_DATA.whatsappNumber}?text=I'm interested in ${HOUSE_DATA.address}`;

  return (
    <div className="house-app">
      {/* FULL SCREEN VISUAL HEADER */}
      <section className="hero-section" style={{ backgroundImage: `url(${HOUSE_DATA.mainImage})` }}>
        <div className="hero-gradient">
          <div className="hero-content">
            <h1 className="main-address">{HOUSE_DATA.address}</h1>
            <p className="main-price">{HOUSE_DATA.price}</p>
          </div>
        </div>
      </section>

      <main className="details-container">
        {/* QUICK STATS ROW */}
        <div className="stats-row">
          <div className="stat">
            <strong>{HOUSE_DATA.stats.beds}</strong>
            <span>Beds</span>
          </div>
          <div className="stat">
            <strong>{HOUSE_DATA.stats.baths}</strong>
            <span>Bath</span>
          </div>
          <div className="stat">
            <strong>{HOUSE_DATA.stats.floor}</strong>
            <span>Floor</span>
          </div>
          <div className="stat">
            <strong>{HOUSE_DATA.stats.lot}</strong>
            <span>Lot</span>
          </div>
        </div>

        <section className="info-block">
          <p className="description">{HOUSE_DATA.description}</p>

          {/* THE CHECKLIST POSTER */}
          <div className="checklist-poster">
            {posterItems.map((item, index) => (
              <div key={index} className="badge">
                <span className="dot"></span> {item.label}
              </div>
            ))}
          </div>
        </section>

        {/* FLOATING CONTACT BUTTON */}
        <div className="action-area">
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="primary-btn">
            INQUIRE VIA WHATSAPP
          </a>
        </div>
      </main>
    </div>
  );
}

export default App;

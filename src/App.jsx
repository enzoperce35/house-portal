import { HOUSE_DATA } from './houseConfig';
import './App.css';

function App() {
  // Filter the checklist to only show included items
  const posterItems = HOUSE_DATA.checklist.filter(item => item.included);

  return (
    <div className="container">
      {/* 1. Header & Greeting */}
      <header className="hero">
        <p className="greeting-text">{HOUSE_DATA.greeting}</p>
        <h1>{HOUSE_DATA.address}</h1>
        <h2 className="price">{HOUSE_DATA.price}</h2>
      </header>

      {/* 2. Stats Bar */}
      <section className="stats-bar">
        {Object.entries(HOUSE_DATA.stats).map(([key, value]) => (
          <div key={key} className="stat-item">
            <span className="label">{key.toUpperCase()}</span>
            <span className="value">{value}</span>
          </div>
        ))}
      </section>

      {/* 3. The Poster Checklist */}
      <section className="poster-section">
        <h3>Available Details</h3>
        <ul className="checklist">
          {posterItems.map((item, index) => (
            <li key={index}>✅ {item.label}</li>
          ))}
        </ul>
      </section>

      {/* 4. Description & CTA */}
      <section className="info">
        <p>{HOUSE_DATA.description}</p>
        <div className="contact-box">
          <p>Interested? Reach out directly:</p>
          <strong>{HOUSE_DATA.contact}</strong>
        </div>
      </section>
    </div>
  );
}

export default App;

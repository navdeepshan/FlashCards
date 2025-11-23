import { Link } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-header">
          <h1>🇪🇸 Spanish Flashcards</h1>
          <p className="home-subtitle">Master Spanish vocabulary with interactive flashcards</p>
        </div>
        
        <div className="home-buttons">
          <Link to="/study">
            <button className="btn-primary home-btn">
              <span className="btn-icon">📚</span>
              <span>Study Mode</span>
            </button>
          </Link>
          <Link to="/quiz">
            <button className="btn-primary home-btn">
              <span className="btn-icon">✍️</span>
              <span>Quiz Mode</span>
            </button>
          </Link>
          <Link to="/stats">
            <button className="btn-secondary home-btn">
              <span className="btn-icon">📊</span>
              <span>Statistics</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;


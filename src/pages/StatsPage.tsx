import { Link } from 'react-router-dom';
import './StatsPage.css';

function StatsPage() {
  return (
    <div className="stats-container">
      <div className="stats-content">
        <div className="stats-header">
          <h1>📊 Statistics</h1>
          <p className="stats-subtitle">Track your learning progress</p>
        </div>
        
        <div className="stats-card">
          <div className="stats-placeholder">
            <span className="stats-icon">📈</span>
            <p>Statistics tracking will be implemented in Phase 5.</p>
            <p className="stats-note">Your progress will be displayed here once you start studying!</p>
          </div>
        </div>
        
        <Link to="/">
          <button className="btn-secondary back-btn">← Back to Home</button>
        </Link>
      </div>
    </div>
  );
}

export default StatsPage;


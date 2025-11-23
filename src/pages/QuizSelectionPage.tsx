import { useNavigate } from 'react-router-dom';
import './CategorySelectionPage.css';

const categoryConfig = {
  animals: { icon: '🐾', label: 'Animals', class: 'btn-category-animals' },
  food: { icon: '🍎', label: 'Food', class: 'btn-category-food' },
  verbs: { icon: '🏃', label: 'Verbs', class: 'btn-category-verbs' },
};

function QuizSelectionPage() {
  const navigate = useNavigate();
  const categories = ['animals', 'food', 'verbs'] as const;

  const handleCategorySelect = (category: string) => {
    // For now, just log - this will be implemented in Phase 4
    console.log(`Selected category for quiz: ${category}`);
    // TODO: Navigate to quiz session in Phase 4
  };

  return (
    <div className="category-container">
      <div className="category-content">
        <div className="category-header">
          <h1>Select a Category for Quiz</h1>
          <div className="mode-badge">
            ✍️ Quiz Mode
          </div>
        </div>
        
        <div className="category-grid">
          {categories.map((category) => {
            const config = categoryConfig[category];
            return (
              <button
                key={category}
                onClick={() => handleCategorySelect(category)}
                className={`category-card ${config.class}`}
              >
                <span className="category-icon">{config.icon}</span>
                <span className="category-label">{config.label}</span>
              </button>
            );
          })}
        </div>
        
        <button onClick={() => navigate('/')} className="btn-secondary back-btn">
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

export default QuizSelectionPage;


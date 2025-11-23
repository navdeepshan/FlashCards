import { useNavigate } from 'react-router-dom';
import './CategorySelectionPage.css';

interface CategorySelectionPageProps {
  mode: 'study' | 'quiz';
}

const categoryConfig = {
  animals: { icon: '🐾', label: 'Animals', class: 'btn-category-animals' },
  food: { icon: '🍎', label: 'Food', class: 'btn-category-food' },
  verbs: { icon: '🏃', label: 'Verbs', class: 'btn-category-verbs' },
};

function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const navigate = useNavigate();
  const categories = ['animals', 'food', 'verbs'] as const;

  const handleCategorySelect = (category: string) => {
    if (mode === 'study') {
      navigate(`/study/session?category=${category}`);
    } else {
      // Quiz mode will be implemented in Phase 4
      console.log(`Selected category for quiz: ${category}`);
    }
  };

  return (
    <div className="category-container">
      <div className="category-content">
        <div className="category-header">
          <h1>Select a Category</h1>
          <div className="mode-badge">
            {mode === 'study' ? '📚 Study Mode' : '✍️ Quiz Mode'}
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

export default CategorySelectionPage;


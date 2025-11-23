import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Flashcard from '../components/Flashcard';
import { flashcards, Flashcard as FlashcardType } from '../data/flashcards';
import './StudySession.css';

function StudySession() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') as 'animals' | 'food' | 'verbs' | null;
  
  // Filter flashcards by category
  const categoryCards = useMemo(() => {
    if (!category) return [];
    return flashcards.filter(card => card.category === category);
  }, [category]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [incorrectCards, setIncorrectCards] = useState<FlashcardType[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const currentCard = categoryCards[currentIndex];

  const handleAnswer = (isCorrect: boolean) => {
    if (!currentCard) return;

    // Track incorrect answers
    if (!isCorrect) {
      setIncorrectCards(prev => [...prev, currentCard]);
    }

    // Move to next card
    if (currentIndex < categoryCards.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // All cards reviewed
      setIsComplete(true);
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setIncorrectCards([]);
    setIsComplete(false);
  };

  if (!category || categoryCards.length === 0) {
    return (
      <div className="study-session-container">
        <div className="study-session-content">
          <h1>Invalid Category</h1>
          <p>Please select a valid category to study.</p>
          <button onClick={handleBackToHome} className="btn-secondary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="study-session-container">
        <div className="study-session-content">
          <div className="completion-card">
            <h1>🎉 Study Session Complete!</h1>
            <div className="stats-summary">
              <div className="stat-item">
                <span className="stat-label">Total Cards:</span>
                <span className="stat-value">{categoryCards.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Incorrect:</span>
                <span className="stat-value incorrect">{incorrectCards.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Correct:</span>
                <span className="stat-value correct">
                  {categoryCards.length - incorrectCards.length}
                </span>
              </div>
            </div>
            <div className="completion-actions">
              <button onClick={handleRestart} className="btn-primary">
                🔄 Study Again
              </button>
              <button onClick={handleBackToHome} className="btn-secondary">
                ← Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="study-session-container">
      <div className="study-session-content">
        <div className="study-header">
          <h1>Study Mode</h1>
          <div className="progress-info">
            <span className="progress-text">
              Card {currentIndex + 1} of {categoryCards.length}
            </span>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${((currentIndex + 1) / categoryCards.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <Flashcard
          spanish={currentCard.spanish}
          english={currentCard.english}
          onAnswer={handleAnswer}
        />

        <button onClick={handleBackToHome} className="btn-secondary back-btn">
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

export default StudySession;


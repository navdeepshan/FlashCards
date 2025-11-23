import { useState } from 'react';
import './Flashcard.css';

export interface FlashcardProps {
  spanish: string;
  english: string;
  onAnswer: (isCorrect: boolean) => void;
}

function Flashcard({ spanish, english, onAnswer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true);
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    onAnswer(isCorrect);
    setIsFlipped(false);
  };

  return (
    <div className="flashcard-container">
      <div 
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
      >
        <div className="flashcard-front">
          <div className="flashcard-content">
            <span className="flashcard-label">Spanish</span>
            <h2 className="flashcard-text">{spanish}</h2>
            {!isFlipped && (
              <p className="flashcard-hint">Click to flip</p>
            )}
          </div>
        </div>
        <div className="flashcard-back">
          <div className="flashcard-content">
            <span className="flashcard-label">English</span>
            <h2 className="flashcard-text">{english}</h2>
          </div>
        </div>
      </div>
      
      {isFlipped && (
        <div className="flashcard-actions">
          <button 
            className="btn-answer btn-correct"
            onClick={() => handleAnswer(true)}
          >
            ✅ I got it right
          </button>
          <button 
            className="btn-answer btn-incorrect"
            onClick={() => handleAnswer(false)}
          >
            ❌ I got it wrong
          </button>
        </div>
      )}
    </div>
  );
}

export default Flashcard;


import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import QuizSelectionPage from './pages/QuizSelectionPage';
import StatsPage from './pages/StatsPage';
import StudySession from './pages/StudySession';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/study" element={<CategorySelectionPage mode="study" />} />
        <Route path="/study/session" element={<StudySession />} />
        <Route path="/quiz" element={<QuizSelectionPage />} />
        <Route path="/stats" element={<StatsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


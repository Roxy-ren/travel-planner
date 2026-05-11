import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PlanningPage from './pages/PlanningPage';
import ResultPage from './pages/ResultPage';
import HistoryPage from './pages/HistoryPage';

export default function App() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 min-h-screen">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/planning" element={<PlanningPage />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </div>
  );
}

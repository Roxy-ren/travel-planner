import { Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-rose-500">AI Travel Planner</h1>
      <Routes>
        <Route path="/" element={<div>Home</div>} />
      </Routes>
    </div>
  );
}

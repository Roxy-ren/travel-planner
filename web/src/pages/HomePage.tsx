import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgentPipeline } from '../hooks/useAgentPipeline';
import type { TripRequest } from '@shared/types';

const INTEREST_OPTIONS = [
  { key: 'culture', label: '🏛️ Culture' },
  { key: 'nature', label: '🌿 Nature' },
  { key: 'food', label: '🍜 Food' },
  { key: 'shopping', label: '🛍️ Shopping' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { startPlanning } = useAgentPipeline();

  const [form, setForm] = useState({
    destination_type: '', origin: '', start_date: '',
    days: 7, budget: 'mid', interests: [] as string[], people: 1,
  });

  const toggleInterest = (key: string) => {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(key)
        ? f.interests.filter((i) => i !== key)
        : [...f.interests, key],
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.destination_type || form.interests.length === 0) return;
    const request: TripRequest = {
      ...form,
      start_date: form.start_date || new Date().toISOString().slice(0, 10),
    };
    await startPlanning(request);
    navigate('/planning');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-rose-500 mb-2">AI Travel Planner</h1>
      <p className="text-gray-400 mb-8">Multi-agent powered trip planning with intelligent caching</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Where do you want to go?</label>
          <input
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white
                       placeholder-gray-500 focus:border-rose-500 focus:outline-none"
            placeholder="e.g. Japan, Europe, Southeast Asia..."
            value={form.destination_type}
            onChange={(e) => setForm((f) => ({ ...f, destination_type: e.target.value }))}
            required
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Origin</label>
            <input
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-3 text-white
                         placeholder-gray-500 focus:border-rose-500 focus:outline-none text-sm"
              placeholder="e.g. Beijing"
              value={form.origin}
              onChange={(e) => setForm((f) => ({ ...f, origin: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Start Date</label>
            <input
              type="date"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-3 text-white
                         focus:border-rose-500 focus:outline-none text-sm"
              value={form.start_date}
              onChange={(e) => setForm((f) => ({ ...f, start_date: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Days</label>
            <input
              type="number" min={1} max={30}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-3 text-white
                         focus:border-rose-500 focus:outline-none text-sm"
              value={form.days}
              onChange={(e) => setForm((f) => ({ ...f, days: Number(e.target.value) }))}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Budget</label>
            <select
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white
                         focus:border-rose-500 focus:outline-none"
              value={form.budget}
              onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
            >
              <option value="budget">Budget</option>
              <option value="mid">Mid-range</option>
              <option value="luxury">Luxury</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Travelers</label>
            <input
              type="number" min={1} max={10}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white
                         focus:border-rose-500 focus:outline-none"
              value={form.people}
              onChange={(e) => setForm((f) => ({ ...f, people: Number(e.target.value) }))}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Interests</label>
          <div className="flex gap-3 flex-wrap">
            {INTEREST_OPTIONS.map((opt) => (
              <button
                key={opt.key} type="button"
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  form.interests.includes(opt.key)
                    ? 'bg-rose-500 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
                onClick={() => toggleInterest(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-xl
                     transition disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!form.destination_type || form.interests.length === 0}
        >
          Start Planning ✈️
        </button>
      </form>
    </div>
  );
}

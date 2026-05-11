import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlanStore } from '../stores/planStore';
import type { CityOption, DayPlan, WeatherInfo } from '@shared/types';

type Tab = 'overview' | 'itinerary' | 'budget' | 'weather';
const TABS: { key: Tab; label: string; emoji: string }[] = [
  { key: 'overview', label: 'Overview', emoji: '📋' },
  { key: 'itinerary', label: 'Itinerary', emoji: '📅' },
  { key: 'budget', label: 'Budget', emoji: '💰' },
  { key: 'weather', label: 'Weather', emoji: '🌤️' },
];

function OverviewTab({ cities, days }: { cities: CityOption[]; days: DayPlan[] }) {
  const { result } = usePlanStore();
  const breakdown = result?.budget?.breakdown;

  return (
    <div className="space-y-4">
      <div className="bg-gray-900 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-3">Destination</h3>
        {cities.map((c, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
            <div>
              <span className="text-white font-medium">{c.city}, {c.country}</span>
              <p className="text-sm text-gray-500">{c.reason}</p>
            </div>
            <span className="text-emerald-400">⭐ {c.score}</span>
          </div>
        ))}
      </div>
      <div className="bg-gray-900 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-3">Trip Summary</h3>
        <p className="text-gray-400">
          {days.length} days
          {days.length > 0 && ` · ${days[0].date} to ${days[days.length - 1].date}`}
        </p>
        {breakdown && (
          <p className="text-gray-400 mt-2">
            Total: <span className="text-emerald-400 font-bold">{breakdown.currency} {breakdown.total?.toLocaleString()}</span>
          </p>
        )}
      </div>
    </div>
  );
}

function ItineraryTab({ days }: { days: DayPlan[] }) {
  return (
    <div className="space-y-3">
      {days.map((d) => (
        <div key={d.day} className="bg-gray-900 rounded-xl p-5">
          <h3 className="text-rose-400 font-semibold mb-2">Day {d.day} — {d.date}</h3>
          <div className="space-y-2 text-sm text-gray-400">
            <p><span className="text-gray-500">Attractions:</span> {(d.attractions || []).join(', ')}</p>
            <p><span className="text-gray-500">Meals:</span> {(d.meals || []).join(', ')}</p>
            <p><span className="text-gray-500">Transport:</span> {d.transport}</p>
            {d.notes && <p className="text-gray-600 italic">{d.notes}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

function BudgetTab() {
  const { result } = usePlanStore();
  const breakdown = result?.budget?.breakdown;
  if (!breakdown) return null;

  const items: [string, number][] = [
    ['✈️ Flights', breakdown.flights],
    ['🏨 Hotel', breakdown.hotel],
    ['🍜 Food', breakdown.food],
    ['🎫 Tickets', breakdown.tickets],
    ['🚇 Transport', breakdown.transport],
    ['📦 Other', breakdown.other],
  ];

  return (
    <div className="bg-gray-900 rounded-xl p-6">
      <div className="text-center mb-6">
        <p className="text-4xl font-bold text-emerald-400">{breakdown.currency} {breakdown.total?.toLocaleString()}</p>
        <p className="text-gray-500 mt-1">Total Estimated Cost</p>
      </div>
      <div className="space-y-3">
        {items.map(([label, amount]) => (
          <div key={label} className="flex justify-between py-2 border-b border-gray-800 last:border-0">
            <span className="text-gray-400">{label}</span>
            <span className="text-white">{breakdown.currency} {amount?.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function WeatherTab({ weather }: { weather: WeatherInfo[] }) {
  return (
    <div className="space-y-3">
      {weather.map((w, i) => (
        <div key={i} className="bg-gray-900 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-white font-medium">{w.date}</p>
            <p className="text-sm text-gray-500">{w.clothing_tips}</p>
          </div>
          <div className="text-right">
            <p className="text-white">{w.temp_high}° / {w.temp_low}°</p>
            <p className="text-sm text-gray-400">{w.condition} · {w.humidity}%</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ResultPage() {
  const navigate = useNavigate();
  const { result, events } = usePlanStore();
  const [tab, setTab] = useState<Tab>('overview');
  const cacheHits = events.filter((e) => e.type === 'cache_hit');
  const tokensSaved = cacheHits.reduce((sum, h) => sum + (h.tokens_saved || 0), 0);

  if (!result) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 mb-4">No plan found</p>
        <button onClick={() => navigate('/')} className="text-rose-400 hover:underline">Start a new plan</button>
      </div>
    );
  }

  const cities = result.destination?.cities || [];
  const days = result.itinerary?.days || [];
  const weather = result.weather?.weather || [];

  const firstCity = cities[0]?.city;
  const secondCity = cities[1]?.city;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {firstCity || 'Your Trip'}
            {secondCity && ` + ${secondCity}`}
          </h2>
          <p className="text-gray-400">{result.planner?.days} days · {result.planner?.budget} budget</p>
        </div>
        {tokensSaved > 0 && (
          <span className="bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full text-sm">
            💾 {tokensSaved.toLocaleString()} tokens saved
          </span>
        )}
      </div>

      <div className="flex gap-2 mb-6">
        {TABS.map((t) => (
          <button key={t.key}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              tab === t.key ? 'bg-rose-500 text-white' : 'bg-gray-900 text-gray-400 hover:bg-gray-800'
            }`}
            onClick={() => setTab(t.key)}>
            {t.emoji} {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && <OverviewTab cities={cities} days={days} />}
      {tab === 'itinerary' && <ItineraryTab days={days} />}
      {tab === 'budget' && <BudgetTab />}
      {tab === 'weather' && <WeatherTab weather={weather} />}

      <div className="mt-8 flex gap-3">
        <button onClick={() => navigate('/history')} className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl transition">
          View History
        </button>
        <button onClick={() => navigate('/')} className="flex-1 bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl transition">
          New Plan
        </button>
      </div>
    </div>
  );
}

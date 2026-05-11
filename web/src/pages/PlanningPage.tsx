import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlanStore } from '../stores/planStore';

const AGENT_ICONS: Record<string, string> = {
  Planner: '🧠', Destination: '📍', Itinerary: '📅',
  Budget: '💰', Weather: '🌤️', Merger: '📋',
};

const ALL_AGENTS = ['Planner', 'Destination', 'Itinerary', 'Budget', 'Weather', 'Merger'];

export default function PlanningPage() {
  const navigate = useNavigate();
  const { events, isPlanning, result } = usePlanStore();

  useEffect(() => {
    if (result && !isPlanning) {
      const timer = setTimeout(() => navigate('/result'), 800);
      return () => clearTimeout(timer);
    }
  }, [result, isPlanning, navigate]);

  const completed = events.filter((e) => e.type === 'agent_complete' && e.agent).map((e) => e.agent!);
  const started = events.filter((e) => e.type === 'agent_start' && e.agent).map((e) => e.agent!);
  const current = started.find((a) => !completed.includes(a));
  const cacheHits = events.filter((e) => e.type === 'cache_hit');
  const errors = events.filter((e) => e.type === 'agent_error');

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">
        {isPlanning ? 'Planning your trip...' : 'Planning complete!'}
      </h2>

      <div className="space-y-3 mb-8">
        {ALL_AGENTS.map((agent) => {
          const done = completed.includes(agent);
          const active = current === agent;
          const failed = errors.some((e) => e.agent === agent);
          return (
            <div
              key={agent}
              className={`flex items-center gap-4 p-4 rounded-lg transition ${
                done ? 'bg-emerald-500/10 border border-emerald-500/30' :
                active ? 'bg-rose-500/10 border border-rose-500/30' :
                failed ? 'bg-red-500/10 border border-red-500/30' :
                'bg-gray-900 border border-gray-800'
              }`}
            >
              <span className="text-xl">{AGENT_ICONS[agent] || '🤖'}</span>
              <div className="flex-1">
                <span className={done ? 'text-emerald-400' : active ? 'text-rose-400' : 'text-gray-600'}>
                  {agent}
                </span>
              </div>
              <span>
                {done ? '✅' : active ?
                  <span className="inline-block w-4 h-4 border-2 border-rose-400 border-t-transparent rounded-full animate-spin" /> :
                  failed ? '❌' : '⏳'}
              </span>
            </div>
          );
        })}
      </div>

      {cacheHits.length > 0 && (
        <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg p-4 mb-4">
          <h3 className="text-indigo-400 font-semibold mb-2">💾 Cache Hits</h3>
          {cacheHits.map((h, i) => (
            <p key={i} className="text-sm text-gray-400">{h.agent}: {h.message}</p>
          ))}
          <p className="text-sm text-indigo-300 mt-2">
            Total tokens saved: {cacheHits.reduce((sum, h) => sum + (h.tokens_saved || 0), 0).toLocaleString()}
          </p>
        </div>
      )}

      {errors.length > 0 && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
          <h3 className="text-red-400 font-semibold">Errors</h3>
          {errors.map((e, i) => (
            <p key={i} className="text-sm text-red-300">{e.agent}: {e.message}</p>
          ))}
        </div>
      )}
    </div>
  );
}

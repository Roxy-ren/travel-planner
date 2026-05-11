import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { HistoryItem } from '@shared/types';

export default function HistoryPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/history')
      .then((r) => r.json())
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">Trip History</h2>
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No trips yet</p>
          <button onClick={() => navigate('/')} className="text-rose-400 hover:underline">
            Plan your first trip
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id}
              onClick={() => navigate(`/result?id=${item.id}`)}
              className="bg-gray-900 rounded-xl p-5 cursor-pointer hover:bg-gray-800 transition"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-white font-semibold">{item.destination_type}</h3>
                  <p className="text-sm text-gray-500">{item.days} days · {item.budget} · {item.created_at}</p>
                </div>
                <span className="text-sm text-indigo-400">💾 Cache</span>
              </div>
            </div>
          ))}
        </div>
      )}
      <button onClick={() => navigate('/')}
        className="w-full mt-6 bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl transition">
        New Plan
      </button>
    </div>
  );
}

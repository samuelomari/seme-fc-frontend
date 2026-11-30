import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Award, Shield } from 'lucide-react';
import { api } from '../services/api';

export default function Players() {
  const [players, setPlayers] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPlayers() {
      try {
        const data = await api.getPlayers();
        setPlayers(data);
      } catch (err) {
        console.error('Failed to load squad:', err);
      } finally {
        setLoading(false);
      }
    }
    loadPlayers();
  }, []);

  const positions = ['ALL', 'GOALKEEPER', 'DEFENDER', 'MIDFIELDER', 'FORWARD'];

  const filteredPlayers = filter === 'ALL'
    ? players
    : players.filter(p => p.position === filter);

  return (
    <div className="space-y-12 pb-20">
      {/* Squad Header */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-xs font-black uppercase text-emerald-400 tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            2026/27 First Team
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mt-4">
            SEME FC SQUAD ROSTER
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Meet the warriors fighting for the badge, representing Seme FC in the Western Regional League.
          </p>

          {/* Position Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {positions.map((pos) => (
              <button
                key={pos}
                onClick={() => setFilter(pos)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filter === pos
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {pos === 'ALL' ? 'Entire Squad' : `${pos}S`}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Squad Grid */}
      <section className="container mx-auto px-4">
        {loading ? (
          <div className="text-center py-20 text-slate-500 font-bold">Loading player squad...</div>
        ) : filteredPlayers.length === 0 ? (
          <div className="text-center py-20 text-slate-500 font-bold">No players found in this category.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredPlayers.map((player) => (
              <Link
                key={player.id}
                to={`/players/${player.id}`}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-4/5 overflow-hidden bg-slate-100">
                  <img
                    src={player.photoUrl}
                    alt={player.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-slate-950/80 backdrop-blur-xs text-white font-heading font-black text-lg flex items-center justify-center border border-white/20">
                    {player.jerseyNumber}
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent text-white">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded">
                      {player.position}
                    </span>
                    <h3 className="font-heading font-black text-xl text-white group-hover:text-amber-300 transition-colors mt-1">
                      {player.name}
                    </h3>
                    <p className="text-[11px] text-slate-300">{player.nationality}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-100 grid grid-cols-4 gap-1 text-center text-xs">
                  <div>
                    <span className="block font-black text-slate-900">{player.appearances}</span>
                    <span className="text-[9px] uppercase font-bold text-slate-500">Apps</span>
                  </div>
                  <div>
                    <span className="block font-black text-emerald-700">{player.goals}</span>
                    <span className="text-[9px] uppercase font-bold text-slate-500">Goals</span>
                  </div>
                  <div>
                    <span className="block font-black text-slate-900">{player.assists}</span>
                    <span className="text-[9px] uppercase font-bold text-slate-500">Assists</span>
                  </div>
                  <div>
                    <span className="block font-black text-amber-600">{player.yellowCards}</span>
                    <span className="text-[9px] uppercase font-bold text-slate-500">Cards</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

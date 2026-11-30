import React, { useEffect, useState } from 'react';
import { Trophy, TrendingUp, Minus } from 'lucide-react';
import { api } from '../services/api';

export default function Standings() {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStandings() {
      try {
        const data = await api.getStandings();
        setStandings(data);
      } catch (err) {
        console.error('Failed to load standings:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStandings();
  }, []);

  return (
    <div className="space-y-12 pb-20">
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-xs font-black uppercase text-emerald-400 tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Western Regional League 2026/27
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mt-4">
            OFFICIAL LEAGUE TABLE
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Live standings, goal differences, match points, and recent five-match form.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900 text-white uppercase font-heading font-black text-xs">
                <tr>
                  <th className="py-4 px-4">Pos</th>
                  <th className="py-4 px-4">Club</th>
                  <th className="py-4 px-3 text-center">MP</th>
                  <th className="py-4 px-3 text-center">W</th>
                  <th className="py-4 px-3 text-center">D</th>
                  <th className="py-4 px-3 text-center">L</th>
                  <th className="py-4 px-3 text-center">GF</th>
                  <th className="py-4 px-3 text-center">GA</th>
                  <th className="py-4 px-3 text-center">GD</th>
                  <th className="py-4 px-4 text-center">Pts</th>
                  <th className="py-4 px-4 text-center">Recent Form</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold">
                {standings.map((team) => (
                  <tr
                    key={team.id}
                    className={`transition-colors ${
                      team.isCurrentClub
                        ? 'bg-emerald-50 text-emerald-950 font-bold border-l-4 border-emerald-600'
                        : 'hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-black">
                      <span className={`w-7 h-7 rounded-full inline-flex items-center justify-center text-xs ${
                        team.position === 1
                          ? 'bg-amber-400 text-slate-900 font-black shadow-xs'
                          : team.position <= 3
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'text-slate-600'
                      }`}>
                        {team.position}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-2">
                        {team.isCurrentClub ? (
                          <img src="/logo.svg" alt="Seme FC" className="w-6 h-6 shrink-0" />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-700 shrink-0">
                            {team.teamName.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <span className="font-heading font-bold text-slate-900">{team.teamName}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-center">{team.played}</td>
                    <td className="py-3.5 px-3 text-center text-emerald-700">{team.won}</td>
                    <td className="py-3.5 px-3 text-center text-slate-500">{team.drawn}</td>
                    <td className="py-3.5 px-3 text-center text-rose-600">{team.lost}</td>
                    <td className="py-3.5 px-3 text-center text-slate-600">{team.goalsFor}</td>
                    <td className="py-3.5 px-3 text-center text-slate-600">{team.goalsAgainst}</td>
                    <td className="py-3.5 px-3 text-center font-bold">
                      {team.goalDiff > 0 ? `+${team.goalDiff}` : team.goalDiff}
                    </td>
                    <td className="py-3.5 px-4 text-center font-heading font-black text-base text-slate-900 bg-slate-50/50">
                      {team.points}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex justify-center space-x-1">
                        {team.form?.split(',').map((f, i) => (
                          <span
                            key={i}
                            className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] font-black text-white ${
                              f === 'W' ? 'bg-emerald-600' : f === 'D' ? 'bg-amber-500' : 'bg-rose-500'
                            }`}
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap gap-4 justify-between items-center">
            <div className="flex items-center space-x-3">
              <span className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 mr-1.5"></span> Leader / Champions</span>
              <span className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1.5"></span> Promotion Playoff Zone</span>
            </div>
            <span>Table officially managed by Seme FC League Administration</span>
          </div>
        </div>
      </section>
    </div>
  );
}

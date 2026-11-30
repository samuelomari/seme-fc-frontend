import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Trophy, CheckCircle, Clock } from 'lucide-react';
import { api } from '../services/api';

export default function Fixtures() {
  const [fixtures, setFixtures] = useState([]);
  const [tab, setTab] = useState('ALL'); // ALL, UPCOMING, RESULTS
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFixtures() {
      try {
        const data = await api.getFixtures();
        setFixtures(data);
      } catch (err) {
        console.error('Failed to load fixtures:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFixtures();
  }, []);

  const filtered = fixtures.filter(f => {
    if (tab === 'UPCOMING') return f.status === 'UPCOMING' || f.status === 'LIVE';
    if (tab === 'RESULTS') return f.status === 'COMPLETED';
    return true;
  });

  return (
    <div className="space-y-12 pb-20">
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-xs font-black uppercase text-emerald-400 tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Western Regional League 2026/27
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mt-4">
            FIXTURES & MATCH RESULTS
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Follow every matchday, kickoff times, scorelines, and match reports of Seme FC.
          </p>

          <div className="flex justify-center space-x-2 mt-8">
            {['ALL', 'UPCOMING', 'RESULTS'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  tab === t
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {t === 'ALL' ? 'All Matches' : t === 'UPCOMING' ? 'Upcoming Fixtures' : 'Previous Results'}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-4xl space-y-6">
        {loading ? (
          <div className="text-center py-20 font-bold text-slate-500">Loading match schedules...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 font-bold text-slate-500">No matches found in this category.</div>
        ) : (
          filtered.map((match) => (
            <div
              key={match.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-emerald-300 transition-all"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 mb-4 border-b border-slate-100 gap-2">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-md">
                  {match.competition}
                </span>
                <div className="flex items-center text-xs text-slate-500 space-x-3">
                  <span className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                    {new Date(match.kickoffTime).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                    {new Date(match.kickoffTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} EAT
                  </span>
                </div>
              </div>

              {/* Match Scoreboard */}
              <div className="grid grid-cols-12 items-center text-center py-4">
                <div className="col-span-5 flex flex-col items-center sm:items-end sm:pr-6">
                  <span className="font-heading font-black text-lg sm:text-xl text-slate-900">
                    {match.homeTeam}
                  </span>
                  <span className="text-[11px] text-slate-400 font-bold uppercase">Home</span>
                </div>

                <div className="col-span-2 flex flex-col items-center">
                  {match.status === 'COMPLETED' ? (
                    <div className="font-heading font-black text-2xl sm:text-3xl text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-xl">
                      {match.homeScore} - {match.awayScore}
                    </div>
                  ) : match.status === 'LIVE' ? (
                    <div className="font-heading font-black text-base text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1 rounded-lg animate-pulse">
                      LIVE
                    </div>
                  ) : (
                    <div className="font-heading font-black text-xl text-slate-400 bg-slate-100 px-3 py-1 rounded-xl">
                      VS
                    </div>
                  )}
                  <span className="text-[10px] font-bold text-slate-500 mt-1 uppercase">
                    {match.status}
                  </span>
                </div>

                <div className="col-span-5 flex flex-col items-center sm:items-start sm:pl-6">
                  <span className="font-heading font-black text-lg sm:text-xl text-slate-900">
                    {match.awayTeam}
                  </span>
                  <span className="text-[11px] text-slate-400 font-bold uppercase">Away</span>
                </div>
              </div>

              {/* Venue & Report footer */}
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-slate-500 gap-2">
                <div className="flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-600 shrink-0" />
                  <span>{match.venue}</span>
                </div>
                {match.manOfTheMatch && (
                  <span className="text-slate-700 font-bold">
                    ⭐ Man of the Match: <span className="text-emerald-700">{match.manOfTheMatch}</span>
                  </span>
                )}
              </div>

              {match.report && (
                <div className="mt-3 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 border border-slate-100">
                  <strong className="text-slate-800">Match Summary: </strong>
                  {match.report}
                </div>
              )}
            </div>
          ))
        )}
      </section>
    </div>
  );
}

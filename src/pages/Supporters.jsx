import React, { useEffect, useState } from 'react';
import { Shield, Award, CheckCircle, Vote, Heart, Sparkles } from 'lucide-react';
import { api } from '../services/api';

export default function Supporters() {
  const [players, setPlayers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', county: 'Kisumu' });
  const [registeredMember, setRegisteredMember] = useState(null);
  const [voteTally, setVoteTally] = useState({});
  const [voted, setVoted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [pData, vData] = await Promise.all([
          api.getPlayers(),
          api.getVotes()
        ]);
        setPlayers(pData);
        if (vData?.tallies) setVoteTally(vData.tallies);
      } catch (err) {
        console.error('Failed to load supporter data:', err);
      }
    }
    loadData();
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await api.registerSupporter(form);
      setRegisteredMember(res.supporter);
      setMessage(res.message);
    } catch (err) {
      setMessage(err.message || 'Error completing registration');
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (playerId) => {
    try {
      const res = await api.vote({ playerId, category: 'Player of the Month' });
      setVoteTally(res.tallies);
      setVoted(true);
    } catch (err) {
      alert('Could not submit vote: ' + err.message);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-xs font-black uppercase text-emerald-400 tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Seme FC Supporter Community
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mt-4">
            JOIN THE GREEN WAVE FAMILY
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Get your official membership card number, participate in Player of the Month voting, and rally behind Seme FC.
          </p>
        </div>
      </section>

      {/* Supporter Registration Form & Membership Card Preview */}
      <section className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="font-heading font-black text-2xl text-slate-900 mb-2">
              Official Membership Registration
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Become a verified member of Seme FC to unlock voting rights and exclusive ticket discounts.
            </p>

            {message && (
              <div className="p-4 mb-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                {message}
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Otieno Juma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Phone Number (M-Pesa)</label>
                  <input
                    type="tel"
                    required
                    placeholder="0712345678"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">County of Residence</label>
                <select
                  value={form.county}
                  onChange={(e) => setForm({ ...form, county: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                >
                  <option value="Kisumu">Kisumu (Seme Sub-County)</option>
                  <option value="Siaya">Siaya</option>
                  <option value="Homabay">Homa Bay</option>
                  <option value="Migori">Migori</option>
                  <option value="Nairobi">Nairobi</option>
                  <option value="Other">Other County / Diaspora</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm transition-colors shadow-sm"
              >
                {loading ? 'Registering...' : 'Complete Supporter Registration (Free)'}
              </button>
            </form>
          </div>

          {/* Digital Member Card Render */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-sm aspect-85/54 bg-gradient-to-br from-emerald-800 via-emerald-950 to-slate-950 rounded-2xl p-6 text-white shadow-2xl border border-emerald-500/40 relative flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-2">
                  <img src="/logo.svg" alt="Seme FC" className="w-10 h-10" />
                  <div>
                    <span className="font-heading font-black text-sm block tracking-wide">SEME FC</span>
                    <span className="text-[9px] text-amber-300 font-bold uppercase tracking-widest">OFFICIAL MEMBER</span>
                  </div>
                </div>
                <span className="text-xs font-black font-mono text-emerald-400">
                  {registeredMember ? registeredMember.membershipNumber : 'SFC-2026-XXXX'}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Member Name</span>
                <span className="font-heading font-bold text-lg text-white block">
                  {registeredMember ? registeredMember.name : (form.name || 'Supporter Name')}
                </span>
                <span className="text-[10px] text-emerald-300 font-semibold">
                  {registeredMember ? registeredMember.county : form.county} County
                </span>
              </div>

              <div className="flex justify-between items-end pt-2 border-t border-white/10 text-[9px] text-slate-400">
                <span>The Green Wave • Est. 2026</span>
                <span className="text-amber-300 font-bold">Valid Season 2026/27</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 text-center mt-4">
              Your digital membership card can be shown for match entry privileges at Seme Sports Ground.
            </p>
          </div>
        </div>
      </section>

      {/* Fan Voting Section: Player of the Month */}
      <section id="voting" className="container mx-auto px-4 max-w-5xl">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-emerald-800/40 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase text-amber-400 tracking-widest flex items-center justify-center">
              <Sparkles className="w-4 h-4 mr-1 text-amber-400" /> Supporters Voice
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white">
              VOTE: PLAYER OF THE MONTH
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Cast your vote for the Seme FC standout performer in the Western Regional League.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {players.slice(0, 4).map((player) => {
              const votes = voteTally[player.id] || 0;
              return (
                <div key={player.id} className="bg-slate-800 rounded-2xl p-4 border border-slate-700 flex flex-col justify-between space-y-4">
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-900 relative">
                    <img src={player.photoUrl} alt={player.name} className="w-full h-full object-cover" />
                    <span className="absolute top-2 right-2 bg-slate-950/80 text-white font-mono font-bold text-xs px-2 py-0.5 rounded">
                      #{player.jerseyNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-emerald-400">{player.position}</span>
                    <h4 className="font-heading font-bold text-base text-white">{player.name}</h4>
                    <span className="text-xs text-amber-400 font-bold block mt-1">
                      {votes} {votes === 1 ? 'Vote' : 'Votes'} Recorded
                    </span>
                  </div>
                  <button
                    onClick={() => handleVote(player.id)}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black rounded-xl text-xs transition-colors flex items-center justify-center space-x-1"
                  >
                    <Vote className="w-3.5 h-3.5" />
                    <span>Vote for Player</span>
                  </button>
                </div>
              );
            })}
          </div>

          {voted && (
            <div className="text-center text-xs font-bold text-emerald-400 bg-emerald-950/60 p-3 rounded-xl border border-emerald-800">
              ✓ Thank you! Your vote has been officially tallied for Seme FC Player of the Month.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

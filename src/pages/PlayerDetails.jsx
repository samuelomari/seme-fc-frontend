import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Shield, Award, Calendar, Flag, Activity } from 'lucide-react';
import { api } from '../services/api';

export default function PlayerDetails() {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPlayer() {
      try {
        const data = await api.getPlayer(id);
        setPlayer(data);
      } catch (err) {
        console.error('Error fetching player details:', err);
      } finally {
        setLoading(false);
      }
    }
    loadPlayer();
  }, [id]);

  if (loading) return <div className="text-center py-20 font-bold text-slate-500">Loading player bio...</div>;
  if (!player) return <div className="text-center py-20 font-bold text-slate-500">Player not found.</div>;

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <Link to="/players" className="inline-flex items-center text-sm font-bold text-emerald-700 hover:underline mb-6">
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Squad Roster
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left: Player Photo & Number Badge */}
        <div className="md:col-span-5 relative bg-slate-900 min-h-[400px]">
          <img
            src={player.photoUrl}
            alt={player.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 w-14 h-14 rounded-2xl bg-slate-950/90 backdrop-blur-md text-amber-400 font-heading font-black text-2xl flex items-center justify-center border border-amber-400/30">
            {player.jerseyNumber}
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-emerald-950/90 backdrop-blur-md p-3 rounded-xl border border-emerald-800 text-white text-xs flex justify-between items-center">
            <span className="font-bold uppercase tracking-wider">{player.position}</span>
            <span className="text-emerald-300 font-semibold">{player.nationality}</span>
          </div>
        </div>

        {/* Right: Bio & Statistics Breakdown */}
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-600 uppercase tracking-widest">
              <span>Seme FC First Team</span>
              <span>•</span>
              <span>Active Roster</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 mt-1">
              {player.name}
            </h1>
            <p className="text-slate-600 text-sm mt-4 leading-relaxed">
              {player.biography || "Dedicated player representing Seme FC with pride, agility and passion in the Western Regional League campaign."}
            </p>
          </div>

          {/* Performance Stats Cards */}
          <div className="space-y-3">
            <h3 className="font-heading font-black text-xs uppercase tracking-wider text-slate-400">
              Season 2026/27 Performance Metrics
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="font-heading font-black text-2xl text-slate-900 block">{player.appearances}</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Appearances</span>
              </div>
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-center">
                <span className="font-heading font-black text-2xl text-emerald-800 block">{player.goals}</span>
                <span className="text-[10px] font-bold text-emerald-700 uppercase">Goals</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="font-heading font-black text-2xl text-slate-900 block">{player.assists}</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Assists</span>
              </div>
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-center">
                <span className="font-heading font-black text-2xl text-amber-800 block">{player.yellowCards}</span>
                <span className="text-[10px] font-bold text-amber-700 uppercase">Yellow Cards</span>
              </div>
            </div>
          </div>

          {/* Player profile quick meta */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 block font-semibold">Nationality</span>
              <span className="font-bold text-slate-800">{player.nationality}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Position</span>
              <span className="font-bold text-slate-800">{player.position}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

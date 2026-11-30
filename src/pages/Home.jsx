import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Trophy, ArrowRight, ShoppingBag, Users, Flame, Award, ChevronRight } from 'lucide-react';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';

export default function Home() {
  const [fixtures, setFixtures] = useState([]);
  const [news, setNews] = useState([]);
  const [players, setPlayers] = useState([]);
  const [standings, setStandings] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [fData, nData, pData, sData, prData] = await Promise.all([
          api.getFixtures(),
          api.getNews(),
          api.getPlayers(),
          api.getStandings(),
          api.getProducts()
        ]);
        setFixtures(fData);
        setNews(nData);
        setPlayers(pData);
        setStandings(sData);
        setProducts(prData);
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  const nextFixture = fixtures.find(f => f.status === 'UPCOMING');
  const latestResult = fixtures.find(f => f.status === 'COMPLETED');
  const featuredSquad = players.slice(0, 4);
  const featuredNews = news.slice(0, 3);
  const featuredShop = products.slice(0, 3);
  const semeStanding = standings.find(s => s.isCurrentClub) || standings[0];

  return (
    <div className="space-y-16 pb-20">
      {/* 1. HERO SECTION - Modern Light Football Aesthetic with Green Accents */}
      <section className="relative overflow-hidden bg-radial from-emerald-900 via-slate-900 to-slate-950 text-white py-20 lg:py-28">
        {/* Subtle decorative grass pitch line pattern */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-widest uppercase">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Western Regional League • Season 2026/27</span>
              </div>

              <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none text-white">
                WE ARE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
                  SEME FOOTBALL CLUB
                </span>
              </h1>

              <p className="text-slate-300 text-lg sm:text-xl font-medium max-w-xl leading-relaxed">
                The pride of Seme sub-county and Lake Victoria. Championing grassroots football excellence, youth development, and community spirit.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/fixtures"
                  className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black rounded-xl text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center space-x-2"
                >
                  <span>Match Schedule</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/shop"
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm backdrop-blur-md border border-white/10 transition-all flex items-center space-x-2"
                >
                  <ShoppingBag className="w-4 h-4 text-emerald-400" />
                  <span>Official 2026/27 Kits</span>
                </Link>
              </div>

              {/* Quick Trophy / Form badge */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 max-w-md">
                <div>
                  <div className="text-2xl font-heading font-black text-amber-400">#1</div>
                  <div className="text-xs text-slate-400 uppercase font-semibold">League Rank</div>
                </div>
                <div>
                  <div className="text-2xl font-heading font-black text-emerald-400">42 PTS</div>
                  <div className="text-xs text-slate-400 uppercase font-semibold">18 Matches</div>
                </div>
                <div>
                  <div className="text-2xl font-heading font-black text-white">+24</div>
                  <div className="text-xs text-slate-400 uppercase font-semibold">Goal Diff</div>
                </div>
              </div>
            </div>

            {/* Right Hero: Upcoming Match Spotlight Card */}
            <div className="lg:col-span-5">
              {nextFixture ? (
                <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-emerald-500/30 relative">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full">
                      Next Matchday
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                      {new Date(nextFixture.kickoffTime).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  <div className="py-8 flex items-center justify-between text-center">
                    <div className="w-2/5 flex flex-col items-center">
                      <img src="/logo.svg" alt="Seme FC" className="w-16 h-16 drop-shadow-md mb-2" />
                      <span className="font-heading font-black text-lg text-slate-900 leading-tight">
                        {nextFixture.homeTeam}
                      </span>
                      <span className="text-xs font-bold text-emerald-600 mt-0.5">Home</span>
                    </div>

                    <div className="w-1/5 flex flex-col items-center">
                      <span className="font-heading font-black text-2xl text-slate-400 bg-slate-100 px-3 py-1 rounded-xl">
                        VS
                      </span>
                      <span className="text-[11px] font-bold text-slate-500 mt-2">15:00 EAT</span>
                    </div>

                    <div className="w-2/5 flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-heading font-black text-slate-700 text-xl mb-2">
                        {nextFixture.awayTeam.slice(0, 3).toUpperCase()}
                      </div>
                      <span className="font-heading font-black text-lg text-slate-900 leading-tight">
                        {nextFixture.awayTeam}
                      </span>
                      <span className="text-xs font-bold text-slate-500 mt-0.5">Away</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-4 text-center space-y-1 mb-4 border border-slate-100">
                    <div className="flex items-center justify-center text-xs text-slate-600 font-medium">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                      {nextFixture.venue}
                    </div>
                    <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                      {nextFixture.competition}
                    </div>
                  </div>

                  <Link
                    to="/fixtures"
                    className="w-full block py-3 text-center bg-slate-900 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm transition-colors"
                  >
                    View All Fixtures & Results
                  </Link>
                </div>
              ) : (
                <div className="bg-white/10 rounded-2xl p-8 text-center backdrop-blur-md">
                  <Trophy className="w-12 h-12 text-amber-400 mx-auto mb-2" />
                  <p className="font-bold">Next match announcements coming soon.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. MATCH HIGHLIGHT STRIP (Latest Result & Quick Stat) */}
      {latestResult && (
        <section className="container mx-auto px-4 -mt-8 relative z-20">
          <div className="bg-white rounded-2xl p-5 shadow-lg border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase rounded-md tracking-wider">
                Latest Result
              </span>
              <span className="text-sm font-semibold text-slate-600">
                {latestResult.competition}
              </span>
            </div>

            <div className="flex items-center space-x-6 text-center">
              <span className="font-heading font-bold text-slate-900 text-base">{latestResult.homeTeam}</span>
              <span className="font-heading font-black text-2xl text-emerald-700 bg-emerald-50 px-4 py-1 rounded-lg border border-emerald-200">
                {latestResult.homeScore} - {latestResult.awayScore}
              </span>
              <span className="font-heading font-bold text-slate-900 text-base">{latestResult.awayTeam}</span>
            </div>

            <div className="flex items-center space-x-3 text-xs text-slate-500">
              {latestResult.manOfTheMatch && (
                <span>⭐ MOTM: <strong className="text-slate-800">{latestResult.manOfTheMatch}</strong></span>
              )}
              <Link to="/fixtures" className="text-emerald-700 font-bold hover:underline flex items-center">
                Match Report <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 3. MEET THE SQUAD - Featured Players Carousel/Cards */}
      <section className="container mx-auto px-4 pt-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
          <div>
            <div className="text-xs font-black uppercase text-emerald-600 tracking-widest mb-1">First Team</div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900">
              MEET THE SQUAD
            </h2>
          </div>
          <Link to="/players" className="mt-4 md:mt-0 text-emerald-700 font-bold text-sm hover:underline flex items-center">
            View Complete Squad & Player Stats <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredSquad.map((player) => (
            <Link
              key={player.id}
              to={`/players/${player.id}`}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-4/5 overflow-hidden bg-slate-100">
                <img
                  src={player.photoUrl}
                  alt={player.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-slate-900/80 backdrop-blur-xs text-white font-heading font-black text-lg flex items-center justify-center border border-white/20">
                  {player.jerseyNumber}
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    {player.position}
                  </span>
                  <h3 className="font-heading font-black text-xl leading-tight text-white group-hover:text-amber-300 transition-colors">
                    {player.name}
                  </h3>
                </div>
              </div>
              <div className="p-4 grid grid-cols-3 gap-2 text-center text-xs border-t border-slate-100 bg-slate-50">
                <div>
                  <span className="block font-black text-slate-900 text-sm">{player.appearances}</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Apps</span>
                </div>
                <div>
                  <span className="block font-black text-emerald-600 text-sm">{player.goals}</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Goals</span>
                </div>
                <div>
                  <span className="block font-black text-slate-900 text-sm">{player.assists}</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Assists</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. CLUB STORE SPOTLIGHT - Buy Official Merchandise */}
      <section className="bg-emerald-950 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
            <div>
              <span className="text-xs font-black uppercase text-amber-400 tracking-widest">Official Store</span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-white">
                WEAR THE GREEN WAVE PRIDE
              </h2>
              <p className="text-slate-300 text-sm mt-1">Official jerseys, training wear and accessories with M-Pesa checkout</p>
            </div>
            <Link to="/shop" className="mt-4 md:mt-0 text-amber-300 font-bold text-sm hover:underline flex items-center">
              Visit All Store Products <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredShop.map((product) => (
              <div
                key={product.id}
                className="bg-white text-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-100 flex flex-col justify-between"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-100">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900 text-white text-[11px] font-bold px-2.5 py-1 rounded-md uppercase">
                    {product.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <span className="text-xs text-slate-400 font-semibold block">Price</span>
                      <span className="font-heading font-black text-xl text-emerald-800">
                        KES {product.priceKES.toLocaleString()}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(product, product.sizes?.[0] || 'M')}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-sm transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LEAGUE STANDINGS & LATEST NEWS SPLIT SECTION */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Latest News Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                CLUB NEWS & ANNOUNCEMENTS
              </h2>
              <Link to="/news" className="text-emerald-700 text-xs font-bold hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-4">
              {featuredNews.map((article) => (
                <Link
                  key={article.id}
                  to={`/news/${article.slug}`}
                  className="group flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all"
                >
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full sm:w-48 h-36 object-cover rounded-xl bg-slate-100 shrink-0 group-hover:scale-102 transition-transform"
                  />
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                        {article.category}
                      </span>
                      <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug mt-1">
                        {article.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                        {article.summary}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 mt-2">
                      {new Date(article.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} • {article.author}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* League Table Preview Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                LEAGUE TABLE
              </h2>
              <Link to="/standings" className="text-emerald-700 text-xs font-bold hover:underline">
                Full Table
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-black border-b border-slate-200 text-[10px]">
                  <tr>
                    <th className="py-3 px-3">Pos</th>
                    <th className="py-3 px-3">Club</th>
                    <th className="py-3 px-2 text-center">P</th>
                    <th className="py-3 px-2 text-center">GD</th>
                    <th className="py-3 px-3 text-right">Pts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold">
                  {standings.slice(0, 6).map((team) => (
                    <tr
                      key={team.id}
                      className={team.isCurrentClub ? 'bg-emerald-50/80 font-bold text-emerald-950' : 'hover:bg-slate-50'}
                    >
                      <td className="py-2.5 px-3">
                        <span className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] ${
                          team.position === 1 ? 'bg-amber-400 text-slate-900 font-black' : 'text-slate-600'
                        }`}>
                          {team.position}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="flex items-center space-x-1.5">
                          {team.isCurrentClub && <img src="/logo.svg" alt="Seme FC" className="w-4 h-4 shrink-0" />}
                          <span className="truncate max-w-[140px]">{team.teamName}</span>
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-center text-slate-500">{team.played}</td>
                      <td className="py-2.5 px-2 text-center text-slate-500">
                        {team.goalDiff > 0 ? `+${team.goalDiff}` : team.goalDiff}
                      </td>
                      <td className="py-2.5 px-3 text-right font-heading font-black text-slate-900">
                        {team.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                <Link to="/standings" className="text-xs font-bold text-emerald-700 hover:underline">
                  View Full Western Regional League Standings & Form →
                </Link>
              </div>
            </div>

            {/* Supporter Registration Banner */}
            <div className="bg-gradient-to-r from-emerald-700 to-teal-800 text-white rounded-2xl p-6 shadow-md">
              <h3 className="font-heading font-black text-xl leading-tight">BECOME AN OFFICIAL MEMBER</h3>
              <p className="text-xs text-emerald-100 mt-1 mb-4">
                Receive your official Seme FC membership card number, voting rights, and exclusive club perks.
              </p>
              <Link
                to="/supporters"
                className="inline-block px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl text-xs transition-colors shadow-sm"
              >
                Register as a Member
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, Calendar, Trophy, Newspaper, ShoppingBag, DollarSign, 
  PlusCircle, Trash2, Edit3, CheckCircle, RefreshCw, LogOut, Package
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function AdminDashboard() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [players, setPlayers] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Quick form states
  const [showAddPlayer, setShowAddPlayer] = useState(false);
  const [newPlayer, setNewPlayer] = useState({
    name: '', jerseyNumber: 11, position: 'FORWARD', nationality: 'Kenyan',
    photoUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
    biography: ''
  });

  const [showAddFixture, setShowAddFixture] = useState(false);
  const [newFixture, setNewFixture] = useState({
    homeTeam: 'Seme FC', awayTeam: '', kickoffTime: '2026-12-20T15:00',
    venue: 'Seme Sports Ground, Kisumu', competition: 'Western Regional League'
  });

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '', priceKES: 2500, category: 'Jerseys', stock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1580087433295-ab2600c1030e?auto=format&fit=crop&w=600&q=80',
    description: ''
  });

  useEffect(() => {
    if (!isAdmin) {
      navigate('/login');
      return;
    }
    loadAdminData();
  }, [isAdmin]);

  async function loadAdminData() {
    setLoading(true);
    try {
      const [st, pl, fx, ord, pr, nw] = await Promise.all([
        api.getAdminStats(),
        api.getPlayers(),
        api.getFixtures(),
        api.getOrders(),
        api.getProducts(),
        api.getNews()
      ]);
      setStats(st);
      setPlayers(pl);
      setFixtures(fx);
      setOrders(ord);
      setProducts(pr);
      setNews(nw);
    } catch (err) {
      console.error('Failed to load admin stats:', err);
    } finally {
      setLoading(false);
    }
  }

  // Action: Add Player
  const handleAddPlayer = async (e) => {
    e.preventDefault();
    try {
      await api.createPlayer(newPlayer);
      setShowAddPlayer(false);
      loadAdminData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // Action: Delete Player
  const handleDeletePlayer = async (id) => {
    if (!confirm('Are you sure you want to remove this player?')) return;
    try {
      await api.deletePlayer(id);
      loadAdminData();
    } catch (err) {
      alert(err.message);
    }
  };

  // Action: Add Fixture
  const handleAddFixture = async (e) => {
    e.preventDefault();
    try {
      await api.createFixture(newFixture);
      setShowAddFixture(false);
      loadAdminData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // Action: Add Product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await api.createProduct(newProduct);
      setShowAddProduct(false);
      loadAdminData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // Action: Update Order Status
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await api.updateOrderStatus(orderId, { status: newStatus });
      loadAdminData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20">
      {/* Admin Top Bar */}
      <div className="bg-slate-900 text-white border-b border-slate-800">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center space-x-3">
            <img src="/logo.svg" alt="Seme FC" className="w-10 h-10" />
            <div>
              <h1 className="font-heading font-black text-xl text-white">Seme FC Official Administration</h1>
              <span className="text-[11px] text-emerald-400 font-bold uppercase tracking-wider">
                Logged in as {user?.name} ({user?.role})
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={loadAdminData}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold flex items-center space-x-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh</span>
            </button>
            <button
              onClick={() => { logout(); navigate('/login'); }}
              className="px-3 py-2 bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900 rounded-xl text-xs font-bold flex items-center space-x-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
          {[
            { id: 'overview', label: 'Club Overview', icon: Trophy },
            { id: 'players', label: 'Player Management', icon: Users },
            { id: 'matches', label: 'Fixtures & Scores', icon: Calendar },
            { id: 'store', label: 'Store Products', icon: Package },
            { id: 'orders', label: 'E-Commerce Orders', icon: ShoppingBag }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW METRICS */}
        {activeTab === 'overview' && stats && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs uppercase font-bold">First Team Squad</span>
                  <Users className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="font-heading font-black text-3xl text-slate-900">{stats.totalPlayers}</div>
                <span className="text-[11px] text-emerald-600 font-bold">Registered Players</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs uppercase font-bold">Match Schedule</span>
                  <Calendar className="w-5 h-5 text-amber-500" />
                </div>
                <div className="font-heading font-black text-3xl text-slate-900">{stats.upcomingMatches}</div>
                <span className="text-[11px] text-slate-500 font-medium">Upcoming Fixtures</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs uppercase font-bold">Merchandise Sales</span>
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="font-heading font-black text-3xl text-emerald-700">
                  KES {stats.totalRevenueKES.toLocaleString()}
                </div>
                <span className="text-[11px] text-slate-500 font-medium">{stats.totalOrders} Total Orders</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs uppercase font-bold">Supporter Community</span>
                  <Trophy className="w-5 h-5 text-amber-500" />
                </div>
                <div className="font-heading font-black text-3xl text-slate-900">{stats.totalSupporters}</div>
                <span className="text-[11px] text-slate-500 font-medium">Official Members</span>
              </div>
            </div>

            {/* Quick action shortcuts */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h3 className="font-heading font-bold text-base text-slate-900 mb-4">Quick Operations</h3>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => { setActiveTab('players'); setShowAddPlayer(true); }}
                  className="px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 flex items-center space-x-2"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Register New Player</span>
                </button>
                <button
                  onClick={() => { setActiveTab('matches'); setShowAddFixture(true); }}
                  className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 flex items-center space-x-2"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Schedule Matchday Fixture</span>
                </button>
                <button
                  onClick={() => { setActiveTab('store'); setShowAddProduct(true); }}
                  className="px-4 py-2.5 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold hover:bg-amber-400 flex items-center space-x-2"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Add Store Merchandise</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PLAYERS MANAGEMENT */}
        {activeTab === 'players' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-heading font-black text-2xl text-slate-900">Players Roster Management</h2>
              <button
                onClick={() => setShowAddPlayer(!showAddPlayer)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{showAddPlayer ? 'Close Form' : 'Register Player'}</span>
              </button>
            </div>

            {showAddPlayer && (
              <form onSubmit={handleAddPlayer} className="bg-white p-6 rounded-2xl border border-emerald-300 shadow-sm space-y-4">
                <h3 className="font-heading font-bold text-slate-900 text-base">New Squad Member</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={newPlayer.name}
                    onChange={(e) => setNewPlayer({ ...newPlayer, name: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Jersey Number"
                    value={newPlayer.jerseyNumber}
                    onChange={(e) => setNewPlayer({ ...newPlayer, jerseyNumber: Number(e.target.value) })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                  <select
                    value={newPlayer.position}
                    onChange={(e) => setNewPlayer({ ...newPlayer, position: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  >
                    <option value="GOALKEEPER">Goalkeeper</option>
                    <option value="DEFENDER">Defender</option>
                    <option value="MIDFIELDER">Midfielder</option>
                    <option value="FORWARD">Forward</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="url"
                    placeholder="Photo URL"
                    value={newPlayer.photoUrl}
                    onChange={(e) => setNewPlayer({ ...newPlayer, photoUrl: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Player Biography"
                    value={newPlayer.biography}
                    onChange={(e) => setNewPlayer({ ...newPlayer, biography: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                </div>
                <button type="submit" className="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-xs">
                  Save Player to Squad
                </button>
              </form>
            )}

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-black border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Player</th>
                    <th className="py-3 px-3">Position</th>
                    <th className="py-3 px-3">Jersey #</th>
                    <th className="py-3 px-3">Apps</th>
                    <th className="py-3 px-3">Goals</th>
                    <th className="py-3 px-3">Assists</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold">
                  {players.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 flex items-center space-x-3">
                        <img src={p.photoUrl} alt={p.name} className="w-8 h-8 rounded-full object-cover" />
                        <span className="font-heading font-bold text-slate-900">{p.name}</span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">{p.position}</td>
                      <td className="py-3 px-3 text-slate-900 font-black">#{p.jerseyNumber}</td>
                      <td className="py-3 px-3">{p.appearances}</td>
                      <td className="py-3 px-3 text-emerald-700 font-black">{p.goals}</td>
                      <td className="py-3 px-3">{p.assists}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleDeletePlayer(p.id)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: FIXTURES & MATCH RESULTS */}
        {activeTab === 'matches' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-heading font-black text-2xl text-slate-900">Matches & Fixture Management</h2>
              <button
                onClick={() => setShowAddFixture(!showAddFixture)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{showAddFixture ? 'Close Form' : 'Schedule Match'}</span>
              </button>
            </div>

            {showAddFixture && (
              <form onSubmit={handleAddFixture} className="bg-white p-6 rounded-2xl border border-emerald-300 shadow-sm space-y-4">
                <h3 className="font-heading font-bold text-slate-900 text-base">Schedule New Fixture</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Home Team"
                    value={newFixture.homeTeam}
                    onChange={(e) => setNewFixture({ ...newFixture, homeTeam: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Away Team"
                    value={newFixture.awayTeam}
                    onChange={(e) => setNewFixture({ ...newFixture, awayTeam: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="datetime-local"
                    required
                    value={newFixture.kickoffTime}
                    onChange={(e) => setNewFixture({ ...newFixture, kickoffTime: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Venue"
                    value={newFixture.venue}
                    onChange={(e) => setNewFixture({ ...newFixture, venue: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                </div>
                <button type="submit" className="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-xs">
                  Save Scheduled Fixture
                </button>
              </form>
            )}

            <div className="space-y-4">
              {fixtures.map((f) => (
                <div key={f.id} className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded">
                      {f.competition}
                    </span>
                    <h4 className="font-heading font-black text-lg text-slate-900 mt-1">
                      {f.homeTeam} vs {f.awayTeam}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {new Date(f.kickoffTime).toLocaleString()} • {f.venue}
                    </p>
                  </div>

                  <div className="flex items-center space-x-3">
                    {f.status === 'COMPLETED' ? (
                      <span className="font-heading font-black text-base text-slate-900 bg-slate-100 px-3 py-1 rounded-xl">
                        {f.homeScore} - {f.awayScore}
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full uppercase">
                        {f.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: STORE PRODUCTS */}
        {activeTab === 'store' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-heading font-black text-2xl text-slate-900">Merchandise Catalog Management</h2>
              <button
                onClick={() => setShowAddProduct(!showAddProduct)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{showAddProduct ? 'Close Form' : 'Add Merchandise'}</span>
              </button>
            </div>

            {showAddProduct && (
              <form onSubmit={handleAddProduct} className="bg-white p-6 rounded-2xl border border-emerald-300 shadow-sm space-y-4">
                <h3 className="font-heading font-bold text-slate-900 text-base">New Store Product</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Product Name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Price in KES"
                    value={newProduct.priceKES}
                    onChange={(e) => setNewProduct({ ...newProduct, priceKES: Number(e.target.value) })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  >
                    <option value="Jerseys">Jerseys</option>
                    <option value="Training wear">Training wear</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Fan merchandise">Fan merchandise</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="url"
                    placeholder="Image URL"
                    value={newProduct.imageUrl}
                    onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    className="px-3 py-2 border rounded-xl text-sm"
                  />
                </div>
                <button type="submit" className="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-xs">
                  Publish to Store
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((prd) => (
                <div key={prd.id} className="bg-white rounded-2xl p-4 border border-slate-200 flex space-x-4 items-center">
                  <img src={prd.imageUrl} alt={prd.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-slate-900 truncate">{prd.name}</h4>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">{prd.category}</span>
                    <span className="font-heading font-black text-sm text-emerald-700">KES {prd.priceKES.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ORDERS & DELIVERIES */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="font-heading font-black text-2xl text-slate-900">Customer Orders & M-Pesa Verifications</h2>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-black border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Order #</th>
                    <th className="py-3 px-3">Customer</th>
                    <th className="py-3 px-3">Phone</th>
                    <th className="py-3 px-3">Amount</th>
                    <th className="py-3 px-3">Payment</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-4 text-right">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold">
                  {orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">{ord.orderNumber}</td>
                      <td className="py-3 px-3 text-slate-800">{ord.customerName}</td>
                      <td className="py-3 px-3 text-slate-600">{ord.customerPhone}</td>
                      <td className="py-3 px-3 font-heading font-black text-slate-900">KES {ord.totalAmountKES.toLocaleString()}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                          ord.paymentStatus === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ord.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-slate-100 text-slate-700 font-bold">
                          {ord.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <select
                          value={ord.status}
                          onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                          className="text-[11px] border border-slate-300 rounded-lg px-2 py-1 bg-white font-medium"
                        >
                          <option value="PENDING_PAYMENT">Pending</option>
                          <option value="PAID">Paid</option>
                          <option value="PROCESSING">Processing</option>
                          <option value="SHIPPED">Shipped</option>
                          <option value="DELIVERED">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

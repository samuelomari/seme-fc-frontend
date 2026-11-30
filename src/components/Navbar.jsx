import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Shield, User, Trophy, Calendar, Users, Newspaper, Image, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { totalItems, setIsCartOpen } = useCart();
  const { user, logout, isAdmin } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Squad', path: '/players' },
    { name: 'Fixtures & Results', path: '/fixtures' },
    { name: 'Standings', path: '/standings' },
    { name: 'News', path: '/news' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Shop', path: '/shop' },
    { name: 'Supporters', path: '/supporters' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top micro bar for Club Identity */}
      <div className="bg-emerald-900 text-emerald-100 text-xs py-1.5 px-4 font-medium flex justify-between items-center">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>WESTERN REGIONAL LEAGUE LEADERS 2026/27</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/supporters" className="hover:text-amber-300 transition-colors">Join Club Membership</Link>
            <span className="text-emerald-700">|</span>
            {user ? (
              <div className="flex items-center space-x-2">
                <span>Hi, {user.name}</span>
                {isAdmin && (
                  <Link to="/admin" className="bg-amber-400 text-slate-900 px-2 py-0.5 rounded font-bold text-[10px] hover:bg-amber-300">
                    ADMIN
                  </Link>
                )}
                <button onClick={logout} className="text-emerald-300 hover:text-white ml-2 underline text-[11px]">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="hover:text-white transition-colors">Admin & Fan Login</Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <Link to="/" className="flex items-center space-x-3 group">
          <img src="/logo.svg" alt="Seme FC Crest" className="w-12 h-12 drop-shadow-sm group-hover:scale-105 transition-transform" />
          <div>
            <span className="block font-heading font-black text-2xl tracking-tight text-emerald-950 group-hover:text-emerald-700 transition-colors">
              SEME <span className="text-emerald-600">FC</span>
            </span>
            <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-widest">
              The Green Wave
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                isActive(link.path)
                  ? 'bg-emerald-50 text-emerald-700 font-bold border-b-2 border-emerald-600'
                  : 'text-slate-700 hover:text-emerald-700 hover:bg-slate-100'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Quick Action Buttons */}
        <div className="flex items-center space-x-3">
          {/* Cart Icon */}
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Shopping Cart"
            className="relative p-2.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 font-black text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                {totalItems}
              </span>
            )}
          </button>

          {/* Member/Fan Portal CTA */}
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-all"
          >
            Buy Kit
          </Link>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-hidden"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-base font-semibold ${
                isActive(link.path)
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-800 hover:bg-slate-100'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
            <Link
              to="/shop"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2.5 rounded-lg bg-emerald-600 text-white font-bold"
            >
              Official Club Store
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 rounded-lg bg-slate-900 text-amber-300 font-bold"
              >
                Admin Dashboard
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, MapPin, Globe, Share2, Award, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t-4 border-emerald-500">
      <div className="container mx-auto px-4">
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Col 1: Club Crest & Philosophy */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <img src="/logo.svg" alt="Seme FC Crest" className="w-14 h-14" />
              <div>
                <h3 className="font-heading font-black text-2xl text-white tracking-wide">
                  SEME FOOTBALL CLUB
                </h3>
                <p className="text-emerald-400 text-xs font-semibold uppercase tracking-widest">
                  Pride of Lake Victoria • Est. 2026
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Seme FC is a grassroots-driven football club committed to sporting excellence, youth empowerment, and representing the heart and passion of the Seme community on the national stage.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="https://x.com" target="_blank" rel="noreferrer" title="Official Social Page" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" title="Community Page" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white text-base mb-4 uppercase tracking-wider text-emerald-400">
              Club Hub
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Seme FC</Link></li>
              <li><Link to="/players" className="hover:text-emerald-400 transition-colors">First Team Squad</Link></li>
              <li><Link to="/fixtures" className="hover:text-emerald-400 transition-colors">Fixtures & Results</Link></li>
              <li><Link to="/standings" className="hover:text-emerald-400 transition-colors">League Table</Link></li>
              <li><Link to="/news" className="hover:text-emerald-400 transition-colors">Club News & Match Reports</Link></li>
              <li><Link to="/gallery" className="hover:text-emerald-400 transition-colors">Match Photo Gallery</Link></li>
            </ul>
          </div>

          {/* Col 3: Merchandise & Fans */}
          <div>
            <h4 className="font-heading font-bold text-white text-base mb-4 uppercase tracking-wider text-emerald-400">
              Store & Fans
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/shop" className="hover:text-emerald-400 transition-colors">Official Store</Link></li>
              <li><Link to="/shop?category=Jerseys" className="hover:text-emerald-400 transition-colors">Home & Away Kits</Link></li>
              <li><Link to="/shop?category=Accessories" className="hover:text-emerald-400 transition-colors">Caps & Scarves</Link></li>
              <li><Link to="/supporters" className="hover:text-emerald-400 transition-colors">Supporter Registration</Link></li>
              <li><Link to="/supporters#voting" className="hover:text-emerald-400 transition-colors">Player of the Month Vote</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-400 transition-colors">Sponsorship Inquiries</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact & Grounds */}
          <div>
            <h4 className="font-heading font-bold text-white text-base mb-4 uppercase tracking-wider text-emerald-400">
              Matchday & Contact
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Seme Sports Ground, Kombewa, Kisumu County, Kenya</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>+254 712 345 678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>info@semefc.co.ke</span>
              </div>
              <div className="pt-2">
                <span className="inline-block px-3 py-1 bg-emerald-950 text-emerald-300 rounded-full text-xs font-semibold border border-emerald-800">
                  M-Pesa Store Enabled
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sponsor Banner */}
        <div className="py-6 border-y border-slate-800 my-8">
          <p className="text-xs uppercase font-bold tracking-widest text-slate-500 text-center mb-4">
            Proud Club Partners & Community Sponsors
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all">
            <span className="font-heading font-black text-lg text-slate-400">KISUMU COUNTY SPORTS</span>
            <span className="font-heading font-black text-lg text-slate-400">VICTORIA LOGISTICS</span>
            <span className="font-heading font-black text-lg text-slate-400">KOMBEWA ENERGY</span>
            <span className="font-heading font-black text-lg text-slate-400">LAKE AGRO LTD</span>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 pt-4">
          <p>© {new Date().getFullYear()} Seme Football Club. All Rights Reserved. Built with pride for Seme Community.</p>
          <div className="flex items-center space-x-4 mt-3 md:mt-0">
            <Link to="/about" className="hover:text-slate-400">Privacy Policy</Link>
            <Link to="/about" className="hover:text-slate-400">Terms of Service</Link>
            <Link to="/admin" className="text-amber-400 hover:underline">Official Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

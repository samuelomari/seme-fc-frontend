import React from 'react';
import { Shield, Target, Compass, Award, MapPin, Users, Heart, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const leadership = [
    { role: "Club Patron & Founder", name: "Hon. James Ouma", desc: "Visionary community leader driving youth transformation through football in Seme sub-county." },
    { role: "Chairman / President", name: "Eng. Dennis Otieno", desc: "Spearheading infrastructure, strategic partnerships, and commercial sustainability." },
    { role: "Head Coach", name: "Coach Jared 'Zico' Alila", desc: "CAF 'B' certified tactician with extensive regional football coaching pedigree." },
    { role: "Technical Director", name: "Boniface Ambani", desc: "Overseeing youth scout networks and modern player development pathways." }
  ];

  const milestones = [
    { year: "2026", title: "Official Digital Launch & Store", desc: "Unveiling Seme FC digital platform, online e-commerce kit store, and supporter portal." },
    { year: "2025", title: "Regional League Championship", desc: "Topped the Kisumu Sub-County league undefeated with record goal difference." },
    { year: "2024", title: "Club Inception & Grounds Upgrade", desc: "Established Seme FC and modernized Seme Sports Ground playing surface." }
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <span className="text-xs font-black uppercase text-emerald-400 tracking-widest bg-emerald-950/80 px-3 py-1.5 rounded-full border border-emerald-800">
            About Our Football Club
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-6xl text-white mt-4 tracking-tight">
            THE IDENTITY & SPIRIT OF <span className="text-emerald-400">SEME FC</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
            Representing the resilient spirit, cultural pride, and sporting greatness of Seme Sub-County along the shores of Lake Victoria.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs hover:border-emerald-400 transition-all">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-black text-2xl text-slate-900 mb-3">Our Vision</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              To be the premier grassroots football powerhouse in Kenya, producing national team talent and establishing a self-sustaining sports institution celebrated across East Africa.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs hover:border-emerald-400 transition-all">
            <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-black text-2xl text-slate-900 mb-3">Our Mission</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              To scout, nurture, and develop football talent among young men and women in rural Seme, instilling character, discipline, and pathway opportunities into professional athletics.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs hover:border-emerald-400 transition-all">
            <div className="w-12 h-12 bg-slate-100 text-slate-800 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-black text-2xl text-slate-900 mb-3">Core Values</h3>
            <ul className="text-slate-600 text-sm space-y-2">
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 shrink-0" /> Integrity & Fair Play</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 shrink-0" /> Community Pride & Belonging</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 shrink-0" /> Relentless Discipline & Work Ethic</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 shrink-0" /> Youth Mentorship & Empowerment</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Playing Style & Philosophy */}
      <section className="bg-emerald-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-black uppercase text-amber-400 tracking-widest">Tactical Identity</span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl">THE "GREEN WAVE" PLAYING PHILOSOPHY</h2>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
              Seme FC is renowned for dynamic, high-intensity pressing football combined with rapid flank transitions. We play courageous attacking football that entertains supporters while maintaining defensive tenacity.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership & Technical Team */}
      <section className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black uppercase text-emerald-600 tracking-widest">Club Hierarchy</span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900">LEADERSHIP & MANAGEMENT</h2>
          <p className="text-slate-500 text-sm mt-2">Dedicated officials steering the club towards professional excellence</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {leadership.map((leader) => (
            <div key={leader.name} className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-20 h-20 rounded-full bg-slate-100 border-2 border-emerald-500 mx-auto flex items-center justify-center font-heading font-black text-xl text-emerald-900">
                {leader.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg text-slate-900">{leader.name}</h4>
                <p className="text-xs font-bold uppercase text-emerald-600">{leader.role}</p>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{leader.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Home Ground & Location */}
      <section className="container mx-auto px-4">
        <div className="bg-slate-900 text-white rounded-3xl p-8 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
              <MapPin className="w-4 h-4" />
              <span>Fortress Seme</span>
            </div>
            <h3 className="font-heading font-black text-3xl sm:text-4xl leading-tight">
              SEME SPORTS GROUND (KOMBEWA)
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              The home stadium of Seme FC, located at the heart of Kombewa center in Seme sub-county, Kisumu. On matchdays, the ground transforms into a cauldron of green-and-white celebration, with local drums, songs, and electric community support.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-emerald-300">
              <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">Capacity: 3,500 Supporters</span>
              <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">Pitch: Natural Grass</span>
              <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">County: Kisumu, Kenya</span>
            </div>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-800 border-2 border-emerald-500/30">
            <img
              src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80"
              alt="Seme Sports Ground"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

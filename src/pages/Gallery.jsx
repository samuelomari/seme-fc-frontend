import React, { useEffect, useState } from 'react';
import { Camera, Eye, Filter } from 'lucide-react';
import { api } from '../services/api';

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGallery() {
      try {
        const data = await api.getGallery();
        setItems(data);
      } catch (err) {
        console.error('Failed to load gallery:', err);
      } finally {
        setLoading(false);
      }
    }
    loadGallery();
  }, []);

  const categories = ['ALL', 'Match Day', 'Training', 'Fans', 'Celebrations', 'Academy'];
  const filtered = filter === 'ALL' ? items : items.filter(i => i.category === filter);

  return (
    <div className="space-y-12 pb-20">
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-xs font-black uppercase text-emerald-400 tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Moments in Green & White
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mt-4">
            SEME FC PHOTO GALLERY
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Match highlights, tactical training sessions, supporter celebrations, and club milestones.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filter === c
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-6xl">
        {loading ? (
          <div className="text-center py-20 font-bold text-slate-500">Loading photographs...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 font-bold text-slate-500">No photos in this category yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden aspect-4/3 bg-slate-900 border border-slate-200 shadow-sm"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                    {item.category}
                  </span>
                  <h4 className="font-heading font-black text-base leading-tight mt-0.5">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

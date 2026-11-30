import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { api } from '../services/api';

export default function News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      try {
        const data = await api.getNews();
        setNews(data);
      } catch (err) {
        console.error('Failed to load news:', err);
      } finally {
        setLoading(false);
      }
    }
    loadNews();
  }, []);

  return (
    <div className="space-y-12 pb-20">
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-xs font-black uppercase text-emerald-400 tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Official Club Media
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mt-4">
            NEWS & ANNOUNCEMENTS
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Match previews, transfer developments, community football initiatives, and press statements.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-5xl">
        {loading ? (
          <div className="text-center py-20 font-bold text-slate-500">Loading articles...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((article, index) => (
              <div
                key={article.id}
                className={`bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between ${
                  index === 0 ? 'md:col-span-3 lg:grid lg:grid-cols-12 lg:gap-6' : ''
                }`}
              >
                <div className={`overflow-hidden bg-slate-100 ${index === 0 ? 'lg:col-span-7 aspect-16/10' : 'aspect-16/10'}`}>
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className={`p-6 flex-1 flex flex-col justify-between space-y-4 ${index === 0 ? 'lg:col-span-5' : ''}`}>
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                      {article.category}
                    </span>
                    <h3 className={`font-heading font-black text-slate-900 leading-snug mt-3 ${index === 0 ? 'text-2xl sm:text-3xl' : 'text-lg'}`}>
                      {article.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 mt-2">
                      {article.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                    <Link
                      to={`/news/${article.slug}`}
                      className="text-emerald-700 font-bold hover:underline inline-flex items-center"
                    >
                      Read Story <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

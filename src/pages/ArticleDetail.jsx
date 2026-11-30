import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import { api } from '../services/api';

export default function ArticleDetail() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadArticle() {
      try {
        const data = await api.getNewsArticle(slug);
        setArticle(data);
      } catch (err) {
        console.error('Error fetching article:', err);
      } finally {
        setLoading(false);
      }
    }
    loadArticle();
  }, [slug]);

  if (loading) return <div className="text-center py-20 font-bold text-slate-500">Loading article...</div>;
  if (!article) return <div className="text-center py-20 font-bold text-slate-500">Story not found.</div>;

  return (
    <article className="container mx-auto px-4 py-12 max-w-4xl space-y-8">
      <Link to="/news" className="inline-flex items-center text-sm font-bold text-emerald-700 hover:underline">
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to News Archive
      </Link>

      <div className="space-y-4">
        <span className="text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-md">
          {article.category}
        </span>
        <h1 className="font-heading font-black text-3xl sm:text-5xl text-slate-900 leading-tight">
          {article.title}
        </h1>
        <div className="flex items-center text-xs text-slate-500 space-x-4 border-b border-slate-200 pb-4">
          <span className="flex items-center"><Calendar className="w-4 h-4 mr-1 text-slate-400" /> {new Date(article.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          <span>•</span>
          <span className="flex items-center"><User className="w-4 h-4 mr-1 text-slate-400" /> By {article.author}</span>
        </div>
      </div>

      <div className="aspect-16/9 rounded-3xl overflow-hidden bg-slate-100 shadow-md">
        <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
      </div>

      <div className="prose prose-slate max-w-none text-slate-700 text-base sm:text-lg leading-relaxed space-y-4">
        <p className="font-bold text-xl text-slate-900 leading-snug">
          {article.summary}
        </p>
        <div className="pt-2 text-slate-700 whitespace-pre-line">
          {article.content}
        </div>
      </div>

      <div className="pt-8 border-t border-slate-200 flex justify-between items-center">
        <div className="text-xs font-semibold text-slate-500">
          Official Release from Seme Football Club Media Department
        </div>
        <Link to="/shop" className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700">
          Support Club in Store
        </Link>
      </div>
    </article>
  );
}

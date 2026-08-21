import { useParams, Link } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { Calendar, ChevronLeft, Share2 } from 'lucide-react';

export default function NewsArticle() {
  const { slug } = useParams<{ slug: string }>();
  const { news } = useStore();
  
  const article = news.find(n => n.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white border border-slate-200 shadow-sm rounded-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Article Not Found</h2>
          <Link to="/news" className="px-4 py-2 bg-slate-900 text-white font-medium rounded-sm inline-block mt-4">Return to News</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <Link to="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800 mb-8 transition-colors">
          <ChevronLeft size={16} /> Back to News
        </Link>
        
        <div className="bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden">
          {article.imageUrl && (
            <div className="h-64 md:h-96 w-full relative">
              <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
            </div>
          )}
          
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-green-100 text-green-800 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
                {article.category}
              </span>
              <span className="flex items-center gap-1.5 text-sm font-medium text-slate-500">
                <Calendar size={14} />
                {new Date(article.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
              {article.title}
            </h1>
            
            <div className="prose prose-slate prose-lg max-w-none text-slate-700">
              <p className="lead text-xl text-slate-500 font-medium mb-8">
                {article.excerpt}
              </p>
              
              <div className="whitespace-pre-line">
                {article.content}
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
              <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
                <Share2 size={18} /> Share Article
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

import { useStore } from '../../lib/store';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function News() {
  const { news } = useStore();

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">Latest News</h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Official announcements, tournament reports, and community updates from NESF.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map(item => (
            <article key={item.id} className="bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow group">
               <div className="h-48 bg-slate-200 relative overflow-hidden">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="" />
                  ) : (
                    <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-600">
                      <span className="font-bold text-3xl opacity-20">NESF</span>
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-green-600 text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-sm">
                      {item.category}
                    </span>
                  </div>
               </div>
               <div className="p-6 flex flex-col flex-1">
                 <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-3">
                   <Calendar size={14} />
                   {new Date(item.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                 </div>
                 <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-green-700 transition-colors line-clamp-2">
                   {item.title}
                 </h2>
                 <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                   {item.excerpt}
                 </p>
                 <div className="mt-auto pt-4 border-t border-slate-100">
                   <Link to={`/news/${item.slug}`} className="text-sm font-semibold text-green-700 hover:text-green-800">
                     Read Full Story &rarr;
                   </Link>
                 </div>
               </div>
            </article>
          ))}
          {news.length === 0 && (
            <div className="col-span-full py-20 text-center text-slate-500 border border-slate-200 border-dashed rounded-sm bg-white">
              No news articles available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

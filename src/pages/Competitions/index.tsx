import { useState } from 'react';
import { useStore } from '../../lib/store';
import { Calendar, MapPin, Trophy, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

export default function Competitions() {
  const { competitions } = useStore();
  const [filter, setFilter] = useState<'ALL' | 'NATIONAL' | 'STATE'>('ALL');

  const filteredCompetitions = competitions.filter(comp => {
    if (filter === 'ALL') return true;
    return comp.level === filter;
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Competitions</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Official tournaments, national leagues, and community cups sanctioned by NESF.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-4 border-b border-slate-200 mb-8 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setFilter('ALL')}
            className={cn(
              "px-4 py-3 font-semibold text-sm border-b-2 whitespace-nowrap",
              filter === 'ALL' ? "border-green-600 text-green-700" : "border-transparent text-slate-500 hover:text-slate-900"
            )}>
            All Competitions
          </button>
          <button 
            onClick={() => setFilter('NATIONAL')}
            className={cn(
              "px-4 py-3 font-semibold text-sm border-b-2 whitespace-nowrap",
              filter === 'NATIONAL' ? "border-green-600 text-green-700" : "border-transparent text-slate-500 hover:text-slate-900"
            )}>
            National
          </button>
          <button 
            onClick={() => setFilter('STATE')}
            className={cn(
              "px-4 py-3 font-semibold text-sm border-b-2 whitespace-nowrap",
              filter === 'STATE' ? "border-green-600 text-green-700" : "border-transparent text-slate-500 hover:text-slate-900"
            )}>
            State Level
          </button>
        </div>

        {filteredCompetitions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCompetitions.map((comp) => (
              <div key={comp.id} className="bg-white border border-slate-200 rounded-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col group">
                <div className="h-40 bg-slate-100 relative">
                   <div className="absolute top-4 left-4 z-10">
                      <span className={cn(
                        "px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-sm text-white shadow-sm",
                        comp.status === 'ONGOING' ? "bg-red-600" : 
                        comp.status === 'UPCOMING' ? "bg-green-600" : "bg-slate-600"
                      )}>
                        {comp.status}
                      </span>
                   </div>
                   {comp.imageUrl ? (
                     <img src={comp.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="" />
                   ) : (
                     <div className="w-full h-full bg-slate-800"></div>
                   )}
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{comp.game}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{comp.name}</h3>
                  
                  <div className="space-y-3 mb-6 mt-auto">
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <Calendar size={16} className="text-slate-400" />
                      <span>{new Date(comp.startDate).toLocaleDateString()} - {new Date(comp.endDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <MapPin size={16} className="text-slate-400" />
                      <span>{comp.location} {comp.isOnline ? '(Online)' : ''}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <Trophy size={16} className="text-slate-400" />
                      <span className="font-semibold text-green-700">{comp.prizePool}</span>
                    </div>
                  </div>
                  
                  <Link to={`/competitions/${comp.slug}`} className="block w-full py-2.5 border border-slate-300 text-center rounded-sm text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-slate-200 border-dashed bg-white rounded-sm">
            <p className="text-slate-500">No competitions found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

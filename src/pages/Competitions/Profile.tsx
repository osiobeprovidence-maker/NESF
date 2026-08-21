import { useParams, Link } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { Calendar, MapPin, Trophy, Users, ChevronRight, Share2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function CompetitionProfile() {
  const { slug } = useParams<{ slug: string }>();
  const { competitions } = useStore();
  
  const comp = competitions.find(c => c.slug === slug);

  if (!comp) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white border border-slate-200 shadow-sm rounded-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Competition Not Found</h2>
          <Link to="/competitions" className="px-4 py-2 bg-slate-900 text-white font-medium rounded-sm inline-block mt-4">Return to Competitions</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Cover */}
      <div className="h-64 md:h-80 bg-slate-900 relative">
        {comp.imageUrl && (
          <img src={comp.imageUrl} className="w-full h-full object-cover opacity-50" alt="" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/60 to-transparent"></div>
        <div className="absolute top-6 left-4 sm:left-6 lg:left-8">
          <Link to="/competitions" className="text-slate-300 hover:text-white flex items-center gap-2 text-sm font-medium transition-colors">
            &larr; Back to Competitions
          </Link>
        </div>
      </div>

      {/* Header Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-32 mb-12 z-10">
        <div className="flex flex-col md:flex-row gap-8 md:items-end justify-between">
          
          <div className="flex-1 pb-4">
            <div className="flex items-center gap-3 mb-4">
              <span className={cn(
                "px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm text-white shadow-sm",
                comp.status === 'ONGOING' ? "bg-red-600" : 
                comp.status === 'UPCOMING' ? "bg-green-600" : "bg-slate-600"
              )}>
                {comp.status}
              </span>
              <span className="text-green-400 text-sm font-bold uppercase tracking-wider">{comp.game}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">{comp.name}</h1>
            
            <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-300">
              <span className="flex items-center gap-1.5"><Calendar size={16} /> {new Date(comp.startDate).toLocaleDateString('en-GB')} - {new Date(comp.endDate).toLocaleDateString('en-GB')}</span>
              <span className="flex items-center gap-1.5"><MapPin size={16} /> {comp.location}</span>
            </div>
          </div>

          <div className="flex gap-4 shrink-0 mb-4 md:mb-0">
             <div className="bg-white p-4 rounded-sm shadow-md text-center min-w-[120px]">
               <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Prize Pool</div>
               <div className="text-xl font-bold text-green-700">{comp.prizePool}</div>
             </div>
             {comp.status === 'UPCOMING' && (
               <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-4 rounded-sm shadow-md font-bold transition-colors">
                 Register Now
               </button>
             )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden">
          
          {/* Tabs */}
          <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar">
            <button className="px-6 py-4 text-sm font-semibold text-green-700 border-b-2 border-green-600 bg-slate-50 whitespace-nowrap">Overview</button>
            <button className="px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent whitespace-nowrap">Participants</button>
            <button className="px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent whitespace-nowrap">Bracket</button>
            <button className="px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-900 border-b-2 border-transparent whitespace-nowrap">Rules & Format</button>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 space-y-8">
                  <section>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">About the Tournament</h3>
                    <div className="prose prose-slate max-w-none text-slate-600 text-sm leading-relaxed">
                      <p>
                        Welcome to the official page of {comp.name}. This is a premier event sanctioned by the Nigeria Esports Federation (NESF). 
                        Players from across the country will compete for the title and a share of the {comp.prizePool} prize pool.
                      </p>
                      <p className="mt-4">
                        The tournament will feature a group stage followed by a single-elimination knockout bracket. 
                        Top placements will also award NESF National Ranking points, contributing to your overall standing in the federation.
                      </p>
                    </div>
                  </section>
                  
                  <section>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Tournament Format</h3>
                    <ul className="space-y-3 text-sm text-slate-600">
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 shrink-0"></div>
                        <div><strong>Group Stage:</strong> Round-robin format. Top 2 from each group advance.</div>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 shrink-0"></div>
                        <div><strong>Playoffs:</strong> Single-elimination bracket (Best of 3).</div>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 shrink-0"></div>
                        <div><strong>Grand Finals:</strong> Best of 5 match to determine the champion.</div>
                      </li>
                    </ul>
                  </section>
               </div>
               
               <div className="space-y-6">
                  <div className="bg-slate-50 border border-slate-200 p-6 rounded-sm">
                     <h4 className="font-bold text-slate-900 mb-4">Tournament Details</h4>
                     
                     <div className="space-y-4 text-sm">
                        <div className="flex justify-between border-b border-slate-200 pb-3">
                          <span className="text-slate-500">Game</span>
                          <span className="font-semibold text-slate-900">{comp.game}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200 pb-3">
                          <span className="text-slate-500">Platform</span>
                          <span className="font-semibold text-slate-900">Cross-Platform</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200 pb-3">
                          <span className="text-slate-500">Entry Fee</span>
                          <span className="font-semibold text-green-700">Free</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200 pb-3">
                          <span className="text-slate-500">Format</span>
                          <span className="font-semibold text-slate-900">1v1</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Participants</span>
                          <span className="font-semibold text-slate-900">64 Max</span>
                        </div>
                     </div>
                  </div>
                  
                  <button className="w-full flex items-center justify-center gap-2 py-3 border border-slate-300 bg-white rounded-sm text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                    <Share2 size={18} /> Share Tournament
                  </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

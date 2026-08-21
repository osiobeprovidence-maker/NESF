import { useParams, Link } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { MapPin, ShieldAlert, Calendar, Users, Trophy } from 'lucide-react';

export default function ClubProfile() {
  const { slug } = useParams<{ slug: string }>();
  const { clubs, players } = useStore();
  
  const club = clubs.find(c => c.slug === slug);
  const roster = club ? players.filter(p => p.clubId === club.id && p.status === 'APPROVED') : [];

  if (!club) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Club Not Found</h2>
          <Link to="/clubs" className="px-4 py-2 bg-slate-900 text-white font-medium rounded-sm inline-block mt-4">Return to Directory</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Cover */}
      <div className="h-64 md:h-80 bg-slate-900 relative">
        {club.coverUrl && (
          <img src={club.coverUrl} className="w-full h-full object-cover opacity-60" alt="" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
      </div>

      {/* Header Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-24 mb-12 z-10">
        <div className="flex flex-col md:flex-row gap-6 md:items-end">
          <div className="w-32 h-32 md:w-40 md:h-40 bg-white p-2 rounded-sm shadow-lg shrink-0">
            <div className="w-full h-full bg-slate-100 flex items-center justify-center border border-slate-200">
               {club.logoUrl ? (
                 <img src={club.logoUrl} alt={club.name} className="w-full h-full object-contain" />
               ) : (
                 <span className="font-bold text-5xl text-slate-300">{club.name.charAt(0)}</span>
               )}
            </div>
          </div>
          
          <div className="flex-1 pb-4">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{club.name}</h1>
              {club.isVerified && (
                <ShieldAlert size={24} className="text-blue-400 fill-blue-900" />
              )}
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-300">
              <span className="flex items-center gap-1.5"><MapPin size={16} /> {club.state}, Nigeria</span>
              <span className="flex items-center gap-1.5"><Calendar size={16} /> Founded {club.foundedYear}</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-sm shadow-md min-w-[140px] text-center shrink-0 mb-4 md:mb-0">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Club Rank</div>
            <div className="text-3xl font-bold text-slate-900">#{club.ranking}</div>
            <div className="text-sm font-semibold text-green-700 mt-1">{club.points.toLocaleString()} pts</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Col - About */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">About {club.name}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {club.description}
              </p>
            </div>
          </div>

          {/* Right Col - Roster */}
          <div className="lg:col-span-2 space-y-6">
             <div className="bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center gap-2">
                  <Users size={18} className="text-slate-500" />
                  <h3 className="font-bold text-slate-900">Active Roster ({roster.length})</h3>
                </div>
                
                <div className="divide-y divide-slate-100">
                  {roster.length > 0 ? (
                    roster.map(player => (
                      <div key={player.id} className="p-4 px-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden shrink-0">
                            {player.avatarUrl ? (
                              <img src={player.avatarUrl} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-xs">{player.gamerTag.substring(0,2).toUpperCase()}</div>
                            )}
                          </div>
                          <div>
                            <Link to={`/players/${player.id}`} className="font-bold text-slate-900 hover:text-green-700">{player.gamerTag}</Link>
                            <div className="text-xs text-slate-500 mt-0.5">{player.primaryGame}</div>
                          </div>
                        </div>
                        <div className="text-right">
                           <div className="text-xs font-semibold text-slate-500 uppercase">Rank</div>
                           <div className="font-bold text-slate-900">#{player.ranking}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-slate-500">
                      No active players on the roster.
                    </div>
                  )}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

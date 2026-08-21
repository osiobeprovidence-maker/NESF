import { useParams, Link } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { ShieldAlert, Trophy, MapPin, Gamepad2, Calendar, Award } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function PlayerProfile() {
  const { id } = useParams<{ id: string }>();
  const { players, clubs } = useStore();
  
  const player = players.find(p => p.id === id);
  const club = player?.clubId ? clubs.find(c => c.id === player.clubId) : null;

  if (!player) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Player Not Found</h2>
          <p className="text-slate-500 mb-6">The requested player profile does not exist.</p>
          <Link to="/players" className="px-4 py-2 bg-slate-900 text-white font-medium rounded-sm">Return to Directory</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Profile Header */}
      <div className="bg-slate-900 text-white pt-20 pb-24 border-b-4 border-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-8">
            {/* Avatar */}
            <div className="w-32 h-32 md:w-40 md:h-40 bg-slate-800 rounded-sm border-4 border-white shadow-lg flex items-center justify-center overflow-hidden shrink-0 mt-[-40px] md:mt-0 relative z-10">
              {player.avatarUrl ? (
                <img src={player.avatarUrl} alt={player.gamerTag} className="w-full h-full object-cover" />
              ) : (
                <span className="text-5xl font-bold text-slate-500">{player.gamerTag.substring(0, 2).toUpperCase()}</span>
              )}
            </div>
            
            {/* Info */}
            <div className="flex-1 text-center md:text-left mb-2">
              <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{player.gamerTag}</h1>
                {player.isVerified && (
                  <div className="inline-flex items-center gap-1 bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mx-auto md:mx-0">
                    <ShieldAlert size={14} className="fill-blue-500/20" /> Verified Athlete
                  </div>
                )}
              </div>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm font-medium text-slate-300 mt-4">
                <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-sm">
                  <span className="font-mono text-green-400">{player.nesfId}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-slate-500" />
                  {player.state}, Nigeria
                </div>
                {club && (
                  <div className="flex items-center gap-1.5">
                    <ShieldAlert size={16} className="text-slate-500" />
                    <Link to={`/clubs/${club.slug}`} className="hover:text-white transition-colors">{club.name}</Link>
                  </div>
                )}
              </div>
            </div>

            {/* Rank Badge */}
            <div className="bg-white text-slate-900 p-4 rounded-sm shadow-xl text-center min-w-[120px]">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Nat. Rank</div>
              <div className="text-3xl font-bold text-green-700">#{player.ranking}</div>
              <div className="text-sm font-semibold mt-1">{player.points.toLocaleString()} pts</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Details */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Player Overview</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Primary Game</div>
                  <div className="flex items-center gap-2 font-medium text-slate-900">
                    <Gamepad2 size={18} className="text-green-600" /> {player.primaryGame}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Current Club</div>
                  <div className="font-medium text-slate-900">
                    {club ? <Link to={`/clubs/${club.slug}`} className="hover:text-green-600">{club.name}</Link> : 'Free Agent'}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Member Since</div>
                  <div className="flex items-center gap-2 font-medium text-slate-900">
                    <Calendar size={18} className="text-slate-400" /> {new Date(player.createdAt).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                  </div>
                </div>
              </div>
            </div>

            {/* Digital Card Preview */}
            <div className="bg-gradient-to-br from-green-800 to-slate-900 rounded-sm p-1 shadow-md">
              <div className="border border-white/20 p-5 rounded-sm relative overflow-hidden h-[300px] flex flex-col">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="font-bold text-6xl">N</span>
                </div>
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div className="w-8 h-8 bg-white text-green-800 font-bold flex items-center justify-center rounded-sm text-sm">N</div>
                  <div className="text-right">
                    <div className="text-white/70 text-[10px] uppercase tracking-widest font-semibold">Official Player ID</div>
                    <div className="font-mono text-white text-sm mt-0.5">{player.nesfId}</div>
                  </div>
                </div>
                
                <div className="flex gap-4 items-center relative z-10 mt-auto mb-4">
                   <div className="w-16 h-16 bg-slate-800 border-2 border-white/30 rounded-sm overflow-hidden shrink-0">
                    {player.avatarUrl ? (
                      <img src={player.avatarUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-xl">{player.gamerTag.substring(0,2).toUpperCase()}</div>
                    )}
                   </div>
                   <div>
                     <h4 className="text-white font-bold text-xl leading-tight">{player.gamerTag}</h4>
                     <div className="text-green-400 text-xs font-semibold uppercase tracking-wider">{player.primaryGame}</div>
                   </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 mt-auto border-t border-white/20 pt-3 relative z-10">
                   <div>
                     <div className="text-[9px] text-white/60 uppercase">State</div>
                     <div className="text-white text-xs font-medium">{player.state}</div>
                   </div>
                   <div>
                     <div className="text-[9px] text-white/60 uppercase">Rank</div>
                     <div className="text-white text-xs font-medium">#{player.ranking}</div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Stats & History */}
          <div className="lg:col-span-2 space-y-6">
             <div className="bg-white border border-slate-200 shadow-sm rounded-sm overflow-hidden">
                <div className="border-b border-slate-200 px-6 py-4 bg-slate-50">
                  <h3 className="font-bold text-slate-900">Career Statistics</h3>
                </div>
                <div className="p-6">
                  {/* Placeholder for stats - would normally come from DB based on game type */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm text-center">
                      <div className="text-3xl font-bold text-slate-900 mb-1">142</div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Matches</div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm text-center">
                      <div className="text-3xl font-bold text-slate-900 mb-1">68%</div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Win Rate</div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm text-center">
                      <div className="text-3xl font-bold text-slate-900 mb-1">12</div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tournaments</div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm text-center">
                      <div className="text-3xl font-bold text-green-600 mb-1">3</div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Titles</div>
                    </div>
                  </div>
                </div>
             </div>

             <div className="bg-white border border-slate-200 shadow-sm rounded-sm overflow-hidden">
                <div className="border-b border-slate-200 px-6 py-4 bg-slate-50 flex justify-between items-center">
                  <h3 className="font-bold text-slate-900">Recent Achievements</h3>
                </div>
                <div className="p-0">
                  <div className="divide-y divide-slate-100">
                    {/* Placeholder data */}
                    <div className="p-4 px-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                      <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center shrink-0">
                        <Award size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">Champion - Lagos State Qualifiers</h4>
                        <p className="text-slate-500 text-xs mt-0.5">EA SPORTS FC • May 2026</p>
                      </div>
                    </div>
                    <div className="p-4 px-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                      <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center shrink-0">
                        <Trophy size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">Top 8 - NESF National Open</h4>
                        <p className="text-slate-500 text-xs mt-0.5">EA SPORTS FC • March 2026</p>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

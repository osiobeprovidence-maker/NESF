import { useParams, Link } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { MapPin, Users, ShieldAlert, Mail } from 'lucide-react';

export default function StateProfile() {
  const { slug } = useParams<{ slug: string }>();
  const { states, players, clubs } = useStore();
  
  const stateData = states.find(s => s.slug === slug);

  if (!stateData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white border border-slate-200 shadow-sm rounded-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">State Not Found</h2>
          <Link to="/states" className="px-4 py-2 bg-slate-900 text-white font-medium rounded-sm inline-block mt-4">Return to States</Link>
        </div>
      </div>
    );
  }

  const statePlayers = players.filter(p => p.state === stateData.name && p.status === 'APPROVED');
  const stateClubs = clubs.filter(c => c.state === stateData.name && c.isVerified);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="flex items-center gap-3 mb-4">
             <MapPin size={32} className="text-green-500" />
             <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{stateData.name} State Esports</h1>
          </div>
          <p className="text-xl text-slate-300 max-w-2xl">
            Official NESF State Association Profile.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Stats & Info */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Association Info</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">State Coordinator</div>
                  <div className="font-medium text-slate-900">{stateData.coordinatorName}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Contact Email</div>
                  <a href={`mailto:${stateData.contactEmail}`} className="flex items-center gap-2 font-medium text-green-700 hover:underline">
                    <Mail size={16} /> {stateData.contactEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm text-center">
                 <Users size={24} className="mx-auto text-slate-400 mb-2" />
                 <div className="text-3xl font-bold text-slate-900 mb-1">{statePlayers.length}</div>
                 <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Registered Players</div>
               </div>
               <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm text-center">
                 <ShieldAlert size={24} className="mx-auto text-slate-400 mb-2" />
                 <div className="text-3xl font-bold text-slate-900 mb-1">{stateClubs.length}</div>
                 <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Verified Clubs</div>
               </div>
            </div>
          </div>

          {/* Right Column - Lists */}
          <div className="lg:col-span-2 space-y-8">
             
             {/* State Clubs */}
             <section>
               <h3 className="text-2xl font-bold text-slate-900 mb-6">Registered Clubs in {stateData.name}</h3>
               {stateClubs.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {stateClubs.map(club => (
                     <Link key={club.id} to={`/clubs/${club.slug}`} className="bg-white border border-slate-200 p-4 rounded-sm hover:border-green-600 transition-colors flex items-center gap-4 group">
                        <div className="w-12 h-12 bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200">
                          {club.logoUrl ? (
                            <img src={club.logoUrl} alt="" className="w-full h-full object-contain" />
                          ) : (
                            <span className="font-bold text-slate-400">{club.name.charAt(0)}</span>
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 group-hover:text-green-700 transition-colors">{club.name}</div>
                          <div className="text-xs font-semibold text-slate-500 uppercase mt-0.5">Rank #{club.ranking}</div>
                        </div>
                     </Link>
                   ))}
                 </div>
               ) : (
                 <div className="bg-white border border-slate-200 border-dashed p-8 text-center rounded-sm text-slate-500">
                   No verified clubs found in this state.
                 </div>
               )}
             </section>

             {/* Top Players */}
             <section>
               <div className="flex items-center justify-between mb-6">
                 <h3 className="text-2xl font-bold text-slate-900">Top State Players</h3>
                 <Link to={`/players?state=${stateData.name}`} className="text-sm font-semibold text-green-700 hover:text-green-800">View All</Link>
               </div>
               
               <div className="bg-white border border-slate-200 rounded-sm overflow-hidden">
                 <table className="w-full text-sm text-left">
                   <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-xs border-b border-slate-200">
                     <tr>
                       <th className="px-6 py-4">Player</th>
                       <th className="px-6 py-4 hidden sm:table-cell">Game</th>
                       <th className="px-6 py-4 text-right">Nat. Rank</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {statePlayers.slice(0, 5).map(player => (
                       <tr key={player.id} className="hover:bg-slate-50 transition-colors">
                         <td className="px-6 py-4">
                           <Link to={`/players/${player.id}`} className="font-bold text-slate-900 hover:text-green-700">
                             {player.gamerTag}
                           </Link>
                         </td>
                         <td className="px-6 py-4 hidden sm:table-cell text-slate-600">{player.primaryGame}</td>
                         <td className="px-6 py-4 text-right font-bold text-slate-900">#{player.ranking}</td>
                       </tr>
                     ))}
                     {statePlayers.length === 0 && (
                       <tr>
                         <td colSpan={3} className="px-6 py-8 text-center text-slate-500">
                           No verified players found in this state.
                         </td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               </div>
             </section>

          </div>
        </div>
      </div>
    </div>
  );
}

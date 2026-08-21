import { useParams, Link } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { Calendar, ShieldAlert, Swords, Clock, AlertTriangle, Image as ImageIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function MatchDetail() {
  const { id } = useParams<{ id: string }>();
  const { matches, players, competitions } = useStore();
  
  const match = matches.find(m => m.id === id);
  if (!match) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white border border-slate-200 shadow-sm rounded-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Match Not Found</h2>
          <Link to="/competitions" className="px-4 py-2 bg-slate-900 text-white font-medium rounded-sm inline-block mt-4">Return</Link>
        </div>
      </div>
    );
  }

  const comp = competitions.find(c => c.id === match.competitionId);
  const p1 = players.find(p => p.id === match.player1Id);
  const p2 = players.find(p => p.id === match.player2Id);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-slate-900 pt-12 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Link to={`/competitions/${comp?.slug}`} className="text-slate-400 hover:text-white text-sm font-medium mb-8 inline-flex items-center gap-2 transition-colors">
             &larr; Back to {comp?.name || 'Tournament'}
          </Link>
          
          <div className="flex flex-col items-center justify-center text-center">
            <div className="bg-slate-800 text-slate-300 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-sm mb-6">
              {comp?.name} • {match.round}
            </div>
            
            <div className="flex items-center justify-center w-full gap-8 md:gap-16">
              {/* Player 1 */}
              <div className="flex flex-col items-center flex-1">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-slate-800 rounded-full border-4 border-slate-700 flex items-center justify-center mb-4">
                  {p1?.avatarUrl ? (
                    <img src={p1.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span className="text-2xl md:text-3xl font-bold text-slate-500">{p1?.gamerTag.charAt(0)}</span>
                  )}
                </div>
                <Link to={`/players/${p1?.id}`} className="text-xl md:text-3xl font-bold text-white hover:text-green-400 transition-colors">{p1?.gamerTag}</Link>
                <div className="text-slate-400 text-sm mt-1">{p1?.nesfId}</div>
              </div>

              {/* Score / Status */}
              <div className="flex flex-col items-center shrink-0">
                 {match.status === 'COMPLETED' ? (
                   <div className="text-4xl md:text-6xl font-black text-white tracking-tighter">
                     {match.player1Score} <span className="text-slate-600">-</span> {match.player2Score}
                   </div>
                 ) : (
                   <div className="text-3xl font-bold text-slate-500 tracking-widest">VS</div>
                 )}
                 <div className={cn(
                   "mt-4 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm",
                   match.status === 'COMPLETED' ? "bg-slate-800 text-slate-300" :
                   match.status === 'IN_PROGRESS' ? "bg-red-900/50 text-red-400 border border-red-800" :
                   match.status === 'DISPUTED' ? "bg-orange-900/50 text-orange-400 border border-orange-800" :
                   "bg-green-900/50 text-green-400 border border-green-800"
                 )}>
                   {match.status.replace('_', ' ')}
                 </div>
              </div>

              {/* Player 2 */}
              <div className="flex flex-col items-center flex-1">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-slate-800 rounded-full border-4 border-slate-700 flex items-center justify-center mb-4">
                  {p2?.avatarUrl ? (
                    <img src={p2.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span className="text-2xl md:text-3xl font-bold text-slate-500">{p2?.gamerTag.charAt(0)}</span>
                  )}
                </div>
                <Link to={`/players/${p2?.id}`} className="text-xl md:text-3xl font-bold text-white hover:text-green-400 transition-colors">{p2?.gamerTag}</Link>
                <div className="text-slate-400 text-sm mt-1">{p2?.nesfId}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
         <div className="bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden flex flex-col md:flex-row">
            
            <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-slate-200">
               <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2"><Clock size={20} className="text-slate-400" /> Match Information</h3>
               
               <div className="space-y-4 text-sm">
                  <div className="flex justify-between pb-3 border-b border-slate-100">
                    <span className="text-slate-500">Scheduled Time</span>
                    <span className="font-medium text-slate-900">{new Date(match.scheduledTime).toLocaleString('en-GB')}</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-slate-100">
                    <span className="text-slate-500">Game Mode / Map</span>
                    <span className="font-medium text-slate-900">Standard / TBD</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-slate-100">
                    <span className="text-slate-500">Official Referee</span>
                    <span className="font-medium text-slate-900">
                      {match.refereeId ? 'Assigned' : 'Pending'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Format</span>
                    <span className="font-medium text-slate-900">Best of 3</span>
                  </div>
               </div>
            </div>

            <div className="flex-1 p-6 bg-slate-50">
               <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2"><ImageIcon size={20} className="text-slate-400" /> Evidence & Media</h3>
               
               {match.status === 'COMPLETED' ? (
                 <div className="grid grid-cols-2 gap-4">
                   <div className="aspect-video bg-slate-200 rounded-sm border border-slate-300 flex items-center justify-center text-slate-400 text-xs font-semibold">
                      Screenshot 1
                   </div>
                   <div className="aspect-video bg-slate-200 rounded-sm border border-slate-300 flex items-center justify-center text-slate-400 text-xs font-semibold">
                      Screenshot 2
                   </div>
                 </div>
               ) : (
                 <div className="h-full min-h-[120px] border-2 border-dashed border-slate-300 rounded-sm flex flex-col items-center justify-center text-slate-500 text-sm">
                    <ImageIcon size={32} className="mb-2 opacity-50" />
                    No media uploaded yet
                 </div>
               )}
            </div>

         </div>

         {match.status === 'COMPLETED' && (
           <div className="mt-8 bg-white border border-slate-200 rounded-sm shadow-sm p-6 text-center">
             <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 text-orange-600 mb-4">
               <AlertTriangle size={24} />
             </div>
             <h3 className="text-lg font-bold text-slate-900 mb-2">Dispute Result</h3>
             <p className="text-slate-600 text-sm mb-4 max-w-md mx-auto">
               If you believe there is an error with this match result, you can open a dispute. Disputes must be filed within 24 hours of match completion.
             </p>
             <button className="px-4 py-2 border border-slate-300 text-slate-700 font-semibold text-sm rounded-sm hover:bg-slate-50 transition-colors">
               Open Dispute
             </button>
           </div>
         )}
      </div>
    </div>
  );
}

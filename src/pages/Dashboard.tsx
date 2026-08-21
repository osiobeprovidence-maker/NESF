import { useStore } from '../lib/store';
import { Navigate, Link } from 'react-router-dom';
import { Trophy, Calendar, MapPin, Award, ShieldAlert, Bell, ChevronRight, Users, Repeat } from 'lucide-react';
import { useState } from 'react';

export default function Dashboard() {
  const { currentUser, players, clubs, transfers } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'matches' | 'club_management' | 'transfers'>('overview');

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Find player profile if exists
  const playerProfile = players.find(p => p.userId === currentUser.id);
  // Find club if exists
  const club = playerProfile?.clubId ? clubs.find(c => c.id === playerProfile.clubId) : null;
  const isClubManager = currentUser.role === 'CLUB_MANAGER' || (club && club.managerId === currentUser.id);
  const myClub = clubs.find(c => c.managerId === currentUser.id) || club;
  
  const pendingTransfers = transfers.filter(t => t.toClubId === myClub?.id && t.status === 'PENDING');

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Welcome back, {currentUser.fullName}</h1>
              {playerProfile ? (
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <span className="bg-slate-800 px-2.5 py-1 rounded-sm text-green-400 font-mono font-medium">{playerProfile.nesfId}</span>
                  {playerProfile.isVerified && (
                    <span className="flex items-center gap-1 text-blue-400"><ShieldAlert size={14} /> Verified</span>
                  )}
                  {isClubManager && (
                    <span className="bg-purple-900/50 text-purple-400 px-2.5 py-1 rounded-sm font-bold uppercase border border-purple-800">Club Manager</span>
                  )}
                </div>
              ) : (
                <p className="text-slate-400">Complete your profile to unlock all features.</p>
              )}
            </div>
            
            {playerProfile && (
              <div className="bg-white/10 p-4 rounded-sm backdrop-blur-sm border border-white/10 flex items-center gap-6">
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Nat. Rank</div>
                  <div className="text-2xl font-bold">#{playerProfile.ranking}</div>
                </div>
                <div className="w-px h-10 bg-white/20"></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Points</div>
                  <div className="text-2xl font-bold text-green-400">{playerProfile.points.toLocaleString()}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {!playerProfile && (
              <div className="bg-white border-l-4 border-green-600 p-6 rounded-sm shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Complete Your Registration</h3>
                <p className="text-sm text-slate-600 mb-4">You haven't set up your player profile yet. Register as an athlete to receive your NESF ID and start competing.</p>
                <Link to="/register" className="inline-flex px-4 py-2 bg-green-700 text-white text-sm font-semibold rounded-sm hover:bg-green-800 transition-colors">
                  Setup Player Profile
                </Link>
              </div>
            )}

            {playerProfile && (
              <div className="bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden">
                <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar">
                  <button 
                    onClick={() => setActiveTab('overview')}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${activeTab === 'overview' ? 'text-green-700 border-b-2 border-green-600 bg-slate-50' : 'text-slate-600 hover:text-slate-900 border-b-2 border-transparent'}`}
                  >
                    Overview
                  </button>
                  <button 
                    onClick={() => setActiveTab('matches')}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${activeTab === 'matches' ? 'text-green-700 border-b-2 border-green-600 bg-slate-50' : 'text-slate-600 hover:text-slate-900 border-b-2 border-transparent'}`}
                  >
                    My Matches
                  </button>
                  {isClubManager && (
                    <>
                      <button 
                        onClick={() => setActiveTab('club_management')}
                        className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${activeTab === 'club_management' ? 'text-green-700 border-b-2 border-green-600 bg-slate-50' : 'text-slate-600 hover:text-slate-900 border-b-2 border-transparent'}`}
                      >
                        Club Roster
                      </button>
                      <button 
                        onClick={() => setActiveTab('transfers')}
                        className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${activeTab === 'transfers' ? 'text-green-700 border-b-2 border-green-600 bg-slate-50' : 'text-slate-600 hover:text-slate-900 border-b-2 border-transparent'}`}
                      >
                        Transfers
                        {pendingTransfers.length > 0 && (
                          <span className="ml-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{pendingTransfers.length}</span>
                        )}
                      </button>
                    </>
                  )}
                </div>

                <div className="p-6">
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm text-center">
                          <div className="text-2xl font-bold text-slate-900">12</div>
                          <div className="text-xs font-semibold text-slate-500 uppercase mt-1">Tournaments</div>
                        </div>
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm text-center">
                          <div className="text-2xl font-bold text-slate-900">45</div>
                          <div className="text-xs font-semibold text-slate-500 uppercase mt-1">Matches</div>
                        </div>
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm text-center">
                          <div className="text-2xl font-bold text-green-600">62%</div>
                          <div className="text-xs font-semibold text-slate-500 uppercase mt-1">Win Rate</div>
                        </div>
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm text-center">
                          <div className="text-2xl font-bold text-slate-900">2</div>
                          <div className="text-xs font-semibold text-slate-500 uppercase mt-1">Titles</div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Upcoming Schedule</h4>
                        <div className="text-center py-8 text-slate-500 border border-slate-200 border-dashed rounded-sm bg-slate-50 text-sm">
                          No upcoming matches scheduled.
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'matches' && (
                    <div className="text-center py-12 text-slate-500">
                      Match history will appear here once you compete in an official tournament.
                    </div>
                  )}

                  {activeTab === 'club_management' && isClubManager && (
                    <div>
                       <div className="flex justify-between items-center mb-6">
                         <h4 className="font-bold text-slate-900">Active Roster</h4>
                         <button className="text-sm font-semibold text-green-700 bg-green-50 px-3 py-1.5 rounded-sm hover:bg-green-100">
                           + Invite Player
                         </button>
                       </div>
                       
                       <div className="border border-slate-200 rounded-sm overflow-hidden">
                         <table className="w-full text-sm text-left">
                           <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-xs border-b border-slate-200">
                             <tr>
                               <th className="px-4 py-3">Player</th>
                               <th className="px-4 py-3">Game</th>
                               <th className="px-4 py-3">Status</th>
                               <th className="px-4 py-3 text-right">Actions</th>
                             </tr>
                           </thead>
                           <tbody className="divide-y divide-slate-100">
                             {players.filter(p => p.clubId === myClub?.id).map(p => (
                               <tr key={p.id}>
                                 <td className="px-4 py-3 font-semibold text-slate-900">{p.gamerTag}</td>
                                 <td className="px-4 py-3 text-slate-600">{p.primaryGame}</td>
                                 <td className="px-4 py-3">
                                   <span className="text-xs bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded-sm uppercase">Active</span>
                                 </td>
                                 <td className="px-4 py-3 text-right">
                                   <button className="text-slate-400 hover:text-red-600 font-semibold text-xs transition-colors">Release</button>
                                 </td>
                               </tr>
                             ))}
                           </tbody>
                         </table>
                       </div>
                    </div>
                  )}

                  {activeTab === 'transfers' && isClubManager && (
                    <div>
                      <h4 className="font-bold text-slate-900 mb-6">Pending Transfer Requests</h4>
                      {pendingTransfers.length === 0 ? (
                        <div className="text-center py-12 text-slate-500 border border-slate-200 border-dashed rounded-sm">
                          No pending transfers.
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {pendingTransfers.map(t => {
                            const player = players.find(p => p.id === t.playerId);
                            return (
                              <div key={t.id} className="border border-slate-200 rounded-sm p-4 flex items-center justify-between bg-slate-50">
                                <div>
                                  <div className="font-bold text-slate-900">{player?.gamerTag}</div>
                                  <div className="text-xs text-slate-500 mt-0.5">Requested on {new Date(t.requestDate).toLocaleDateString()}</div>
                                </div>
                                <div className="flex gap-2">
                                  <button className="px-3 py-1.5 bg-green-600 text-white text-xs font-bold rounded-sm hover:bg-green-700">Accept</button>
                                  <button className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 text-xs font-bold rounded-sm hover:bg-slate-50">Reject</button>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {playerProfile && (
              <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Digital ID Card</h3>
                <Link to={`/players/${playerProfile.id}`} className="block relative bg-gradient-to-br from-green-800 to-slate-900 rounded-sm p-4 overflow-hidden group">
                  <div className="absolute top-0 right-0 p-2 opacity-10 font-bold text-4xl">N</div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-8 h-8 bg-white text-green-800 font-bold flex items-center justify-center rounded-sm text-xs">N</div>
                      <div className="font-mono text-white text-xs opacity-80">{playerProfile.nesfId}</div>
                    </div>
                    <div className="font-bold text-white text-lg">{playerProfile.gamerTag}</div>
                    <div className="text-green-400 text-xs font-semibold uppercase">{playerProfile.primaryGame}</div>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="bg-white text-slate-900 text-xs font-bold px-3 py-1.5 rounded-sm shadow-sm">View Public Profile</span>
                  </div>
                </Link>
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Bell size={18} className="text-slate-500" /> Notifications
                </h3>
                <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-bold">2</span>
              </div>
              <div className="divide-y divide-slate-100">
                <div className="p-4 px-6 hover:bg-slate-50 transition-colors">
                  <p className="text-sm text-slate-900"><span className="font-semibold text-green-700">Registration Open:</span> NESF National Championship 2026 is now accepting entries.</p>
                  <p className="text-xs text-slate-500 mt-1">2 hours ago</p>
                </div>
                <div className="p-4 px-6 hover:bg-slate-50 transition-colors">
                  <p className="text-sm text-slate-900">Welcome to the Nigeria Esports Federation portal!</p>
                  <p className="text-xs text-slate-500 mt-1">1 day ago</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Quick Links</h3>
              <ul className="space-y-3">
                <li><Link to="/competitions" className="text-sm text-slate-600 hover:text-green-700 flex items-center justify-between group">Find Tournaments <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                <li><Link to="/clubs" className="text-sm text-slate-600 hover:text-green-700 flex items-center justify-between group">Join a Club <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                <li><Link to="/settings" className="text-sm text-slate-600 hover:text-green-700 flex items-center justify-between group">Account Settings <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
              </ul>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

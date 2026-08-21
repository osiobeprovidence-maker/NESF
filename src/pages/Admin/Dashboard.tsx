import { useStore } from '../../lib/store';
import { Navigate, Link } from 'react-router-dom';
import { ShieldAlert, Users, Trophy, CheckCircle, XCircle, Activity, Award, AlertTriangle, FileText, LayoutDashboard, Flag } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

import { motion } from 'motion/react';

export default function AdminDashboard() {
  const { currentUser, players, clubs, competitions, matches, approvePlayer } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'approvals' | 'tournaments' | 'matches' | 'anti_cheat' | 'certificates' | 'state_portal'>('overview');
  
  // Protect route
  if (!currentUser || !['SUPER_ADMIN', 'FEDERATION_ADMIN', 'STATE_ADMIN'].includes(currentUser.role)) {
    return <Navigate to="/login" replace />;
  }

  const isStateAdmin = currentUser.role === 'STATE_ADMIN';
  const pendingPlayers = players.filter(p => p.status === 'PENDING');
  
  const TABS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, roles: ['SUPER_ADMIN', 'FEDERATION_ADMIN', 'STATE_ADMIN'] },
    { id: 'approvals', label: 'Approvals', icon: CheckCircle, roles: ['SUPER_ADMIN', 'FEDERATION_ADMIN', 'STATE_ADMIN'] },
    { id: 'tournaments', label: 'Tournaments', icon: Trophy, roles: ['SUPER_ADMIN', 'FEDERATION_ADMIN'] },
    { id: 'matches', label: 'Match Center', icon: Activity, roles: ['SUPER_ADMIN', 'FEDERATION_ADMIN'] },
    { id: 'certificates', label: 'Certifications', icon: Award, roles: ['SUPER_ADMIN', 'FEDERATION_ADMIN'] },
    { id: 'anti_cheat', label: 'Integrity', icon: AlertTriangle, roles: ['SUPER_ADMIN', 'FEDERATION_ADMIN'] },
    { id: 'state_portal', label: 'State Portal', icon: Flag, roles: ['STATE_ADMIN'] },
  ] as const;

  const allowedTabs = TABS.filter(tab => (tab.roles as readonly string[]).includes(currentUser.role));

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-slate-900 text-white">
         <motion.div 
           initial={{ opacity: 0, y: -10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, ease: "easeOut" }}
           className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
         >
            <div className="flex items-center gap-4 mb-2">
              <h1 className="text-3xl font-bold tracking-tight">Federation Administration</h1>
              <span className="bg-blue-900/50 text-blue-400 border border-blue-800 px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-widest">
                {currentUser.role.replace('_', ' ')}
              </span>
            </div>
            <p className="text-slate-400">Manage the national esports database.</p>
         </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 space-y-1 bg-white border border-slate-200 rounded-sm p-4 shadow-sm h-fit">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 px-3">Management</h3>
            {allowedTabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-semibold transition-colors text-left",
                    activeTab === tab.id 
                      ? "bg-green-50 text-green-700" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <Icon size={18} className={activeTab === tab.id ? "text-green-600" : "text-slate-400"} />
                  {tab.label}
                  {tab.id === 'approvals' && pendingPlayers.length > 0 && (
                    <span className="ml-auto bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">{pendingPlayers.length}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-slate-200 rounded-sm shadow-sm p-6 md:p-8 min-h-[500px]">
              
              {activeTab === 'overview' && (
                <div className="space-y-8 animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">System Overview</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-50 p-6 rounded-sm border border-slate-100 flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                        <Users size={24} />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-slate-900">{players.length}</div>
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Players</div>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 p-6 rounded-sm border border-slate-100 flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">
                        <ShieldAlert size={24} />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-slate-900">{clubs.length}</div>
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Verified Clubs</div>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-sm border border-slate-100 flex items-center gap-4">
                      <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center shrink-0">
                        <Trophy size={24} />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-slate-900">{competitions.length}</div>
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tournaments</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-sm p-8 text-center text-slate-500">
                    <Activity className="mx-auto text-slate-300 mb-2" size={32} />
                    Analytics Dashboard module requires production database connection.
                  </div>
                </div>
              )}

              {activeTab === 'approvals' && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Player Registration Queue</h3>
                  
                  <div className="overflow-x-auto border border-slate-200 rounded-sm">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-xs border-b border-slate-200">
                        <tr>
                          <th className="px-6 py-4">Applicant</th>
                          <th className="px-6 py-4">State</th>
                          <th className="px-6 py-4">Game</th>
                          <th className="px-6 py-4">NESF ID</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pendingPlayers.length > 0 ? (
                          pendingPlayers.map(player => (
                            <tr key={player.id} className="hover:bg-slate-50">
                              <td className="px-6 py-4 font-bold text-slate-900">{player.gamerTag}</td>
                              <td className="px-6 py-4 text-slate-600">{player.state}</td>
                              <td className="px-6 py-4 text-slate-600">{player.primaryGame}</td>
                              <td className="px-6 py-4 font-mono text-slate-500 text-xs">{player.nesfId}</td>
                              <td className="px-6 py-4 text-right flex justify-end gap-2">
                                 <button
                                    onClick={() => approvePlayer(player.id)}
                                   className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded-sm transition-colors"
                                   title="Approve"
                                 >
                                   <CheckCircle size={18} />
                                 </button>
                                 <button
                                    className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-sm transition-colors"
                                   title="Reject"
                                 >
                                   <XCircle size={18} />
                                 </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                              <ShieldAlert size={32} className="mx-auto text-slate-300 mb-2" />
                              No pending registrations.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'tournaments' && (
                <div className="animate-in fade-in duration-300">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900">Tournament Management</h3>
                    <button className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 text-sm font-semibold rounded-sm transition-colors">
                      + Create Tournament
                    </button>
                  </div>
                  <div className="border border-slate-200 rounded-sm overflow-hidden">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-xs border-b border-slate-200">
                        <tr>
                          <th className="px-4 py-3">Tournament</th>
                          <th className="px-4 py-3">Level</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {competitions.map(comp => (
                          <tr key={comp.id}>
                            <td className="px-4 py-3 font-semibold text-slate-900">{comp.name}</td>
                            <td className="px-4 py-3 text-slate-600">{comp.level}</td>
                            <td className="px-4 py-3">
                               <span className={cn(
                                 "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm",
                                 comp.status === 'ONGOING' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                               )}>
                                 {comp.status}
                               </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button className="text-slate-400 hover:text-green-600 font-semibold text-xs transition-colors">Edit</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'matches' && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Match Center</h3>
                  <div className="border border-slate-200 rounded-sm overflow-hidden">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-xs border-b border-slate-200">
                        <tr>
                          <th className="px-4 py-3">ID</th>
                          <th className="px-4 py-3">Matchup</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {matches.map(match => (
                          <tr key={match.id}>
                            <td className="px-4 py-3 text-slate-500 font-mono text-xs">{match.id}</td>
                            <td className="px-4 py-3 font-semibold text-slate-900">
                              {players.find(p => p.id === match.player1Id)?.gamerTag} vs {players.find(p => p.id === match.player2Id)?.gamerTag}
                            </td>
                            <td className="px-4 py-3">
                               <span className={cn(
                                 "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm",
                                 match.status === 'COMPLETED' ? 'bg-slate-100 text-slate-700' : 'bg-green-100 text-green-700'
                               )}>
                                 {match.status}
                               </span>
                            </td>
                            <td className="px-4 py-3 text-right flex justify-end">
                              <Link to={`/matches/${match.id}`} className="text-slate-400 hover:text-green-600 font-semibold text-xs transition-colors">View details</Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'certificates' && (
                <div className="animate-in fade-in duration-300">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900">Certification System</h3>
                    <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 text-sm font-semibold rounded-sm transition-colors">
                      Issue Certificate
                    </button>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-sm p-8 text-center text-slate-500">
                    <Award className="mx-auto text-slate-300 mb-2" size={32} />
                    Manage digital certificates for Referees, Coaches, and Casters.
                  </div>
                </div>
              )}

              {activeTab === 'anti_cheat' && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Integrity & Anti-Cheat</h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-sm p-8 text-center text-slate-500">
                    <AlertTriangle className="mx-auto text-slate-300 mb-2" size={32} />
                    Secure reporting, cheat logs, and disciplinary action workflows.
                  </div>
                </div>
              )}

              {activeTab === 'state_portal' && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">State Association Portal</h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-sm p-8 text-center text-slate-500">
                    <Flag className="mx-auto text-slate-300 mb-2" size={32} />
                    Manage state-level players, clubs, and local tournaments.
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

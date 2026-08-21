import { useState } from 'react';
import { useStore } from '../../lib/store';
import { Trophy, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

export default function Rankings() {
  const { players, clubs } = useStore();
  const [activeTab, setActiveTab] = useState<'players' | 'clubs'>('players');
  const [gameFilter, setGameFilter] = useState('All');

  const approvedPlayers = players.filter(p => p.status === 'APPROVED');
  const verifiedClubs = clubs.filter(c => c.isVerified);
  
  const games = ['All', ...Array.from(new Set(approvedPlayers.map(p => p.primaryGame)))];

  const filteredPlayers = [...approvedPlayers]
    .filter(p => gameFilter === 'All' || p.primaryGame === gameFilter)
    .sort((a, b) => b.points - a.points);
    
  const sortedClubs = [...verifiedClubs].sort((a, b) => b.points - a.points);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">National Rankings</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            The official NESF leaderboard. Earn points through sanctioned competitions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-8">
        <div className="bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-slate-200 bg-slate-50">
            <button 
              onClick={() => setActiveTab('players')}
              className={cn(
                "px-6 py-4 text-sm font-semibold transition-colors",
                activeTab === 'players' ? "bg-white text-green-700 border-t-2 border-t-green-600" : "text-slate-600 hover:text-slate-900 border-t-2 border-transparent"
              )}
            >
              Player Rankings
            </button>
            <button 
              onClick={() => setActiveTab('clubs')}
              className={cn(
                "px-6 py-4 text-sm font-semibold transition-colors",
                activeTab === 'clubs' ? "bg-white text-green-700 border-t-2 border-t-green-600" : "text-slate-600 hover:text-slate-900 border-t-2 border-transparent"
              )}
            >
              Club Rankings
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'players' && (
              <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar">
                {games.map(game => (
                  <button
                    key={game}
                    onClick={() => setGameFilter(game)}
                    className={cn(
                      "px-4 py-2 text-sm font-medium rounded-sm whitespace-nowrap transition-colors border",
                      gameFilter === game 
                        ? "bg-slate-900 text-white border-slate-900" 
                        : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    {game}
                  </button>
                ))}
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-xs border-y border-slate-200">
                  <tr>
                    <th className="px-6 py-4 w-20 text-center">Rank</th>
                    <th className="px-6 py-4">{activeTab === 'players' ? 'Player' : 'Club'}</th>
                    {activeTab === 'players' && <th className="px-6 py-4 hidden md:table-cell">Main Game</th>}
                    <th className="px-6 py-4 hidden sm:table-cell">State</th>
                    <th className="px-6 py-4 text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeTab === 'players' ? (
                    filteredPlayers.map((player, index) => (
                      <tr key={player.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-center font-bold text-slate-900">
                          {index === 0 ? <Trophy className="w-5 h-5 mx-auto text-yellow-500" /> : `#${index + 1}`}
                        </td>
                        <td className="px-6 py-4">
                          <Link to={`/players/${player.id}`} className="font-semibold text-slate-900 hover:text-green-700 flex items-center gap-2">
                            <span>{player.gamerTag}</span>
                            {player.isVerified && <ShieldAlert size={14} className="text-blue-500 fill-blue-50/50" />}
                          </Link>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell text-slate-600">{player.primaryGame}</td>
                        <td className="px-6 py-4 hidden sm:table-cell text-slate-600">{player.state}</td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">
                          {player.points.toLocaleString()} pts
                        </td>
                      </tr>
                    ))
                  ) : (
                    sortedClubs.map((club, index) => (
                      <tr key={club.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-center font-bold text-slate-900">
                          {index === 0 ? <Trophy className="w-5 h-5 mx-auto text-yellow-500" /> : `#${index + 1}`}
                        </td>
                        <td className="px-6 py-4">
                          <Link to={`/clubs/${club.slug}`} className="font-semibold text-slate-900 hover:text-green-700 flex items-center gap-2">
                            <span>{club.name}</span>
                            {club.isVerified && <ShieldAlert size={14} className="text-blue-500 fill-blue-50/50" />}
                          </Link>
                        </td>
                        <td className="px-6 py-4 hidden sm:table-cell text-slate-600">{club.state}</td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">
                          {club.points.toLocaleString()} pts
                        </td>
                      </tr>
                    ))
                  )}
                  
                  {((activeTab === 'players' && filteredPlayers.length === 0) || (activeTab === 'clubs' && sortedClubs.length === 0)) && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-500 border-b border-slate-200">No rankings data available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

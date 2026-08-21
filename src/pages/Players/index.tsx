import { ShieldAlert, Trophy, MapPin, Search, Filter } from 'lucide-react';
import { useStore } from '../../lib/store';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { cn } from '../../lib/utils';

export default function Players() {
  const { players } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [gameFilter, setGameFilter] = useState('All');

  const approvedPlayers = players.filter(p => p.status === 'APPROVED');
  
  const games = ['All', ...Array.from(new Set(approvedPlayers.map(p => p.primaryGame)))];

  const filteredPlayers = approvedPlayers.filter(p => {
    const matchesSearch = p.gamerTag.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.nesfId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGame = gameFilter === 'All' || p.primaryGame === gameFilter;
    return matchesSearch && matchesGame;
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">National Player Directory</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl">
            Discover verified esports athletes across Nigeria. Browse profiles, check rankings, and follow their competitive journey.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-sm border border-slate-200 shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search gamer tag or NESF ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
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
        </div>

        {/* Player Grid */}
        {filteredPlayers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlayers.map((player) => (
              <Link key={player.id} to={`/players/${player.id}`} className="block group">
                <div className="bg-white border border-slate-200 rounded-sm overflow-hidden hover:shadow-md transition-all duration-200 group-hover:border-slate-300 flex flex-col h-full">
                  <div className="p-6 flex flex-col items-center border-b border-slate-100 bg-slate-50/50">
                    <div className="w-20 h-20 bg-slate-200 rounded-full mb-4 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                      {player.avatarUrl ? (
                        <img src={player.avatarUrl} alt={player.gamerTag} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xl font-bold text-slate-400">{player.gamerTag.substring(0, 2).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-green-700 transition-colors">{player.gamerTag}</h3>
                      {player.isVerified && <ShieldAlert size={16} className="text-blue-500 fill-blue-50" />}
                    </div>
                    <div className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">{player.nesfId}</div>
                  </div>
                  
                  <div className="p-5 flex-1 flex flex-col justify-center space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500 flex items-center gap-1.5"><Trophy size={14} /> Main Game</span>
                      <span className="font-semibold text-slate-900">{player.primaryGame}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500 flex items-center gap-1.5"><MapPin size={14} /> State</span>
                      <span className="font-medium text-slate-900">{player.state}</span>
                    </div>
                  </div>
                  
                  <div className="bg-slate-900 p-3 flex justify-between items-center mt-auto">
                    <div className="text-xs text-slate-400 font-medium">National Rank</div>
                    <div className="text-sm font-bold text-white">#{player.ranking}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 border-dashed rounded-sm py-20 text-center flex flex-col items-center">
            <Search size={40} className="text-slate-300 mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-1">No players found</h3>
            <p className="text-slate-500">Try adjusting your filters or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}

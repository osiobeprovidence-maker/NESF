import { Link } from 'react-router-dom';
import { useStore } from '../lib/store';
import { ChevronRight, Trophy, Users, ShieldAlert, Activity, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Home() {
  const { players, clubs, states, competitions } = useStore();

  const activeCompetitions = competitions.filter(c => c.status !== 'COMPLETED').slice(0, 3);
  const topPlayers = [...players].sort((a, b) => b.points - a.points).slice(0, 5);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              The Home of <span className="text-green-500">Nigerian Esports</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              Connecting players, clubs, competitions, and communities across Nigeria. The official infrastructure for national competitive gaming.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/register" 
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-semibold rounded-sm text-white bg-green-600 hover:bg-green-700 transition-colors shadow-sm"
              >
                Join NESF
              </Link>
              <Link 
                to="/competitions" 
                className="inline-flex items-center justify-center px-6 py-3 border border-slate-600 text-base font-semibold rounded-sm text-white hover:bg-slate-800 transition-colors"
              >
                Explore Competitions
              </Link>
              <Link 
                to="/rankings" 
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-slate-300 hover:text-white transition-colors"
              >
                View Rankings <ChevronRight size={18} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* National Statistics */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8 divide-x divide-slate-100">
            <div className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{players.length.toLocaleString()}</span>
              <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Registered Players</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{clubs.length.toLocaleString()}</span>
              <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Registered Clubs</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{states.length}</span>
              <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">States + FCT</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{competitions.length}</span>
              <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Competitions</span>
            </div>
            <div className="hidden lg:flex flex-col items-center justify-center text-center px-4">
              <span className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">8</span>
              <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Supported Games</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live & Upcoming Match Ticker */}
      <div className="bg-slate-900 text-white py-3 overflow-hidden border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-4">
          <div className="flex items-center gap-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold uppercase tracking-widest flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
            LIVE
          </div>
          <div className="flex-1 overflow-x-auto no-scrollbar flex items-center gap-8 whitespace-nowrap">
            <div className="flex items-center gap-4 text-sm">
              <span className="font-semibold text-slate-300">Team Alpha</span>
              <span className="font-bold text-white bg-slate-800 px-3 py-1 rounded">2 - 1</span>
              <span className="font-semibold text-slate-300">Lagos Titans</span>
              <span className="text-slate-500 text-xs ml-2">NESF Fed Cup • EA SPORTS FC</span>
            </div>
            <div className="w-px h-4 bg-slate-700"></div>
            <div className="flex items-center gap-4 text-sm opacity-70">
              <span className="font-semibold text-slate-300">Northern Wolves</span>
              <span className="font-bold text-white px-3 py-1">VS</span>
              <span className="font-semibold text-slate-300">Abuja Elite</span>
              <span className="text-slate-500 text-xs ml-2">Starts 14:00 • CODM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Competitions */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Featured Competitions</h2>
              <p className="mt-2 text-slate-600 max-w-2xl">Official national tournaments and community series.</p>
            </div>
            <Link to="/competitions" className="hidden md:flex items-center text-sm font-semibold text-green-700 hover:text-green-800 transition-colors">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeCompetitions.length > 0 ? (
              activeCompetitions.map(comp => (
                <div key={comp.id} className="bg-white border border-slate-200 rounded-sm overflow-hidden hover:shadow-md transition-shadow group flex flex-col">
                  <div className="h-48 bg-slate-100 relative overflow-hidden">
                    <img src={comp.imageUrl || "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} alt={comp.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4">
                      <span className={cn(
                        "px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-sm text-white",
                        comp.status === 'ONGOING' ? "bg-red-600" : "bg-green-600"
                      )}>
                        {comp.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{comp.game}</div>
                    <h3 className="text-lg font-bold text-slate-900 mb-4 line-clamp-2">{comp.name}</h3>
                    <div className="space-y-2 mb-6 mt-auto">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Dates</span>
                        <span className="font-medium text-slate-900">
                          {new Date(comp.startDate).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })} - {new Date(comp.endDate).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Prize Pool</span>
                        <span className="font-medium text-green-700">{comp.prizePool}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Location</span>
                        <span className="font-medium text-slate-900">{comp.location}</span>
                      </div>
                    </div>
                    <Link to={`/competitions/${comp.slug}`} className="block w-full py-2.5 border border-slate-300 text-center rounded-sm text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center border border-slate-200 border-dashed rounded-sm text-slate-500">
                No active competitions available.
              </div>
            )}
          </div>
          
          <div className="mt-8 md:hidden">
             <Link to="/competitions" className="block w-full py-3 border border-slate-300 text-center rounded-sm text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
              View All Competitions
            </Link>
          </div>
        </div>
      </section>

      {/* National Rankings Preview */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">National Rankings</h2>
              <p className="mt-2 text-slate-600 max-w-2xl">The official standing of players across recognized titles.</p>
            </div>
            
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm font-semibold border-b-2 border-green-700 text-green-700">Players</button>
              <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-900">Clubs</button>
              <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-900">States</button>
            </div>
          </div>

          <div className="border border-slate-200 rounded-sm overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-xs border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 w-20 text-center">Rank</th>
                    <th className="px-6 py-4">Player</th>
                    <th className="px-6 py-4 hidden md:table-cell">Main Game</th>
                    <th className="px-6 py-4 hidden sm:table-cell">State</th>
                    <th className="px-6 py-4 text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {topPlayers.map((player, index) => (
                    <tr key={player.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-center font-bold text-slate-900">
                        {index === 0 ? <Trophy className="w-5 h-5 mx-auto text-yellow-500" /> : `#${index + 1}`}
                      </td>
                      <td className="px-6 py-4">
                        <Link to={`/players/${player.id}`} className="font-semibold text-slate-900 hover:text-green-700 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                          <span>{player.gamerTag}</span>
                          {player.isVerified && <ShieldAlert size={14} className="text-blue-500 fill-blue-50/50" />}
                        </Link>
                        <div className="text-xs text-slate-500 mt-1 md:hidden">{player.primaryGame}</div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell text-slate-600">{player.primaryGame}</td>
                      <td className="px-6 py-4 hidden sm:table-cell text-slate-600">{player.state}</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-900">
                        {player.points.toLocaleString()} pts
                      </td>
                    </tr>
                  ))}
                  {topPlayers.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-500">No ranked players found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="bg-slate-50 p-4 border-t border-slate-200 text-center">
              <Link to="/rankings" className="text-sm font-semibold text-green-700 hover:text-green-800 transition-colors">
                View Full Rankings &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useStore } from '../../lib/store';
import { MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function States() {
  const { states, players, clubs } = useStore();

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">State Associations</h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Explore grassroots esports infrastructure across the 36 states and Federal Capital Territory.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {states.map((state) => {
            const statePlayers = players.filter(p => p.state === state.name && p.status === 'APPROVED').length;
            const stateClubs = clubs.filter(c => c.state === state.name && c.isVerified).length;
            
            return (
              <Link to={`/states/${state.slug}`} key={state.id} className="bg-white border border-slate-200 rounded-sm shadow-sm p-6 hover:border-green-600 transition-colors group">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-green-700 transition-colors flex items-center gap-2">
                      <MapPin size={20} className="text-slate-400" />
                      {state.name}
                    </h3>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                   <div className="bg-slate-50 p-3 rounded-sm border border-slate-100">
                     <div className="text-2xl font-bold text-slate-900">{statePlayers}</div>
                     <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Players</div>
                   </div>
                   <div className="bg-slate-50 p-3 rounded-sm border border-slate-100">
                     <div className="text-2xl font-bold text-slate-900">{stateClubs}</div>
                     <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Clubs</div>
                   </div>
                </div>
                
                <div className="border-t border-slate-100 pt-4">
                  <div className="text-sm font-semibold text-slate-900 mb-1">Coordinator</div>
                  <div className="text-sm text-slate-600">{state.coordinatorName}</div>
                  <div className="text-sm text-green-700 mt-1 block">{state.contactEmail}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

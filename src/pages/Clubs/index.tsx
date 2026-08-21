import { useStore } from '../../lib/store';
import { Link } from 'react-router-dom';
import { Search, MapPin, ShieldAlert, Users } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

export default function Clubs() {
  const { clubs } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  
  const verifiedClubs = clubs.filter(c => c.isVerified);

  const filteredClubs = verifiedClubs.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Registered Clubs</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl">
            Explore official esports organizations across Nigeria.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-8 bg-white p-4 rounded-sm border border-slate-200 shadow-sm max-w-xl">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search club name or state..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
            />
          </div>
        </div>

        {filteredClubs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClubs.map((club) => (
              <Link key={club.id} to={`/clubs/${club.slug}`} className="block group">
                <div className="bg-white border border-slate-200 rounded-sm overflow-hidden hover:shadow-md transition-all duration-200 h-full flex flex-col">
                  {/* Cover */}
                  <div className="h-32 bg-slate-800 relative">
                     {club.coverUrl && <img src={club.coverUrl} className="w-full h-full object-cover opacity-50 group-hover:opacity-75 transition-opacity" alt="" />}
                  </div>
                  
                  {/* Logo & Content */}
                  <div className="p-6 pt-0 flex-1 flex flex-col relative">
                    <div className="w-16 h-16 bg-white border-4 border-white shadow-sm rounded-sm -mt-8 mb-4 relative z-10 flex items-center justify-center overflow-hidden">
                       {club.logoUrl ? (
                         <img src={club.logoUrl} alt={club.name} className="w-full h-full object-cover" />
                       ) : (
                         <span className="font-bold text-xl text-slate-800">{club.name.charAt(0)}</span>
                       )}
                    </div>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-green-700 transition-colors">{club.name}</h3>
                      {club.isVerified && <ShieldAlert size={16} className="text-blue-500 fill-blue-50" />}
                    </div>
                    
                    <p className="text-sm text-slate-600 mb-6 line-clamp-2">
                      {club.description}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                        <MapPin size={16} /> {club.state}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                        Rank #{club.ranking}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 border-dashed rounded-sm py-20 text-center flex flex-col items-center">
            <Users size={40} className="text-slate-300 mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-1">No clubs found</h3>
            <p className="text-slate-500">Try adjusting your search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}

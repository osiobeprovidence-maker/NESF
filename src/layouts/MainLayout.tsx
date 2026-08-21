import { Outlet, Link, useLocation } from 'react-router-dom';
import { useStore } from '../lib/store';
import { Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export function MainLayout() {
  const { currentUser, logout } = useStore();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Competitions', path: '/competitions' },
    { name: 'Rankings', path: '/rankings' },
    { name: 'Players', path: '/players' },
    { name: 'Clubs', path: '/clubs' },
    { name: 'States', path: '/states' },
    { name: 'News', path: '/news' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-green-700 rounded-sm flex items-center justify-center text-white font-bold text-xl">
                  N
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-xl leading-tight text-slate-900 group-hover:text-green-700 transition-colors">NESF</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Nigeria Esports</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    location.pathname === link.path 
                      ? "text-green-700 bg-green-50" 
                      : "text-slate-600 hover:text-green-700 hover:bg-slate-50"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Auth/CTA */}
            <div className="hidden md:flex items-center gap-4">
              {currentUser ? (
                <div className="flex items-center gap-4">
                  <Link 
                    to={['SUPER_ADMIN', 'FEDERATION_ADMIN', 'STATE_ADMIN'].includes(currentUser.role) ? '/admin' : '/dashboard'} 
                    className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-green-700 transition-colors"
                  >
                    <User size={18} />
                    {['SUPER_ADMIN', 'FEDERATION_ADMIN', 'STATE_ADMIN'].includes(currentUser.role) ? 'Admin Portal' : 'Dashboard'}
                  </Link>
                  <button 
                    onClick={logout}
                    className="text-sm font-medium text-slate-500 hover:text-slate-700"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-green-700 transition-colors">
                    Sign In
                  </Link>
                  <Link 
                    to="/register" 
                    className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-sm text-white bg-green-700 hover:bg-green-800 transition-colors"
                  >
                    Join NESF
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-500 hover:text-slate-900 p-2"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-2">
            <div className="px-2 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "block px-3 py-2 rounded-md text-base font-medium",
                    location.pathname === link.path 
                      ? "text-green-700 bg-green-50" 
                      : "text-slate-600 hover:text-green-700 hover:bg-slate-50"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="border-t border-slate-100 my-2 pt-2">
                {currentUser ? (
                  <>
                    <Link 
                      to={['SUPER_ADMIN', 'FEDERATION_ADMIN', 'STATE_ADMIN'].includes(currentUser.role) ? '/admin' : '/dashboard'} 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:bg-slate-50"
                    >
                      {['SUPER_ADMIN', 'FEDERATION_ADMIN', 'STATE_ADMIN'].includes(currentUser.role) ? 'Admin Portal' : 'Dashboard'}
                    </Link>
                    <button 
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link 
                      to="/login" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:bg-slate-50"
                    >
                      Sign In
                    </Link>
                    <Link 
                      to="/register" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-3 py-2 rounded-md text-base font-medium text-green-700 bg-green-50 mt-1"
                    >
                      Join NESF
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 mt-auto border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-green-600 rounded-sm flex items-center justify-center text-white font-bold">
                  N
                </div>
                <span className="font-bold text-lg text-white">NESF</span>
              </div>
              <p className="text-sm text-slate-400 max-w-xs">
                The central digital infrastructure for organized esports in Nigeria. Connecting players, clubs, and communities.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Federation</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="hover:text-white transition-colors">About NESF</Link></li>
                <li><Link to="/states" className="hover:text-white transition-colors">State Associations</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Governance</Link></li>
                <li><Link to="/news" className="hover:text-white transition-colors">News & Media</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Compete</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/competitions" className="hover:text-white transition-colors">Tournaments</Link></li>
                <li><Link to="/rankings" className="hover:text-white transition-colors">National Rankings</Link></li>
                <li><Link to="/players" className="hover:text-white transition-colors">Player Directory</Link></li>
                <li><Link to="/clubs" className="hover:text-white transition-colors">Registered Clubs</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Code of Conduct</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Nigeria Esports Federation. All rights reserved.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0 text-slate-500">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

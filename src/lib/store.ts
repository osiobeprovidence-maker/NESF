import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Player, Club, Competition, News, StateAssociation, Match, Transfer, Certificate } from '../types';
import { mockPlayers, mockClubs, mockCompetitions, mockNews, mockStates, mockMatches, mockTransfers, mockCertificates } from './mockData';

interface AppState {
  currentUser: User | null;
  players: Player[];
  clubs: Club[];
  competitions: Competition[];
  matches: Match[];
  transfers: Transfer[];
  certificates: Certificate[];
  news: News[];
  states: StateAssociation[];
  
  // Actions
  login: (email: string) => void;
  logout: () => void;
  registerUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
  registerPlayer: (player: Omit<Player, 'id' | 'nesfId' | 'status' | 'isVerified' | 'createdAt' | 'points' | 'ranking'>) => void;
  approvePlayer: (id: string) => void;
  verifyClub: (id: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      players: mockPlayers,
      clubs: mockClubs,
      competitions: mockCompetitions,
      matches: mockMatches,
      transfers: mockTransfers,
      certificates: mockCertificates,
      news: mockNews,
      states: mockStates,

      login: (email) => {
        // Mock simple login - just create a dummy session
        let role = 'USER';
        if (email.includes('admin') || email === 'riderezzy@gmail.com') role = 'SUPER_ADMIN';
        if (email.includes('state')) role = 'STATE_ADMIN';
        if (email.includes('club')) role = 'CLUB_MANAGER';
        
        set({ currentUser: { id: 'u1', email, fullName: 'Demo User', role: role as any, createdAt: new Date().toISOString() } });
      },
      
      logout: () => set({ currentUser: null }),
      
      registerUser: (userData) => {
        const newUser: User = {
          ...userData,
          id: `u_${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set({ currentUser: newUser });
      },
      
      registerPlayer: (playerData) => {
        const { currentUser, players } = get();
        if (!currentUser) return;
        
        const newPlayer: Player = {
          ...playerData,
          id: `p_${Date.now()}`,
          nesfId: `NESF-${new Date().getFullYear().toString().slice(2)}-${String(players.length + 1).padStart(6, '0')}`,
          status: 'PENDING',
          isVerified: false,
          points: 0,
          ranking: players.length + 1,
          createdAt: new Date().toISOString(),
        };
        
        set((state) => ({
          players: [...state.players, newPlayer],
        }));
      },
      
      approvePlayer: (id) => {
        set((state) => ({
          players: state.players.map(p => p.id === id ? { ...p, status: 'APPROVED', isVerified: true } : p)
        }));
      },
      
      verifyClub: (id) => {
        set((state) => ({
          clubs: state.clubs.map(c => c.id === id ? { ...c, isVerified: true } : c)
        }));
      }
    }),
    {
      name: 'nesf-storage',
    }
  )
);

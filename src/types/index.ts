export type Role = 'SUPER_ADMIN' | 'FEDERATION_ADMIN' | 'STATE_ADMIN' | 'TOURNAMENT_ORGANIZER' | 'CLUB_MANAGER' | 'COACH' | 'REFEREE' | 'PLAYER' | 'MEDIA_OFFICER' | 'USER';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  createdAt: string;
}

export interface Player {
  id: string;
  userId: string;
  gamerTag: string;
  nesfId: string; // e.g. NESF-26-000001
  state: string;
  primaryGame: string;
  clubId?: string;
  points: number;
  ranking: number;
  avatarUrl?: string;
  isVerified: boolean;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
  createdAt: string;
}

export interface Club {
  id: string;
  name: string;
  slug: string;
  state: string;
  foundedYear: number;
  description: string;
  logoUrl?: string;
  coverUrl?: string;
  isVerified: boolean;
  points: number;
  ranking: number;
  managerId?: string;
  createdAt: string;
}

export interface Competition {
  id: string;
  name: string;
  slug: string;
  game: string;
  level: 'NATIONAL' | 'STATE';
  startDate: string;
  endDate: string;
  prizePool: string;
  status: 'UPCOMING' | 'ONGOING' | 'COMPLETED';
  location: string;
  isOnline: boolean;
  imageUrl?: string;
  organizerId?: string;
  format?: 'Single Elimination' | 'Double Elimination' | 'Swiss' | 'Round Robin' | 'League' | 'Group Stage + Playoffs';
}

export interface Match {
  id: string;
  competitionId: string;
  player1Id: string;
  player2Id: string;
  player1Score?: number;
  player2Score?: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'DISPUTED';
  scheduledTime: string;
  refereeId?: string;
  round?: string;
}

export interface Transfer {
  id: string;
  playerId: string;
  fromClubId?: string;
  toClubId: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  requestDate: string;
  amount?: string;
}

export interface Certificate {
  id: string;
  userId: string;
  type: 'REFEREE' | 'COACH' | 'CASTER' | 'ANALYST' | 'TOURNAMENT_ADMIN' | 'STATE_OFFICIAL';
  level: string;
  issueDate: string;
  expiryDate: string;
  certificateId: string;
}

export interface News {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  imageUrl?: string;
  publishedAt: string;
}

export interface StateAssociation {
  id: string;
  name: string; // Lagos, Kano, FCT, etc.
  slug: string;
  coordinatorName: string;
  contactEmail: string;
}

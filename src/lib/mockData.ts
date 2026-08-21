import type { Player, Club, Competition, News, StateAssociation, Match, Transfer, Certificate } from '../types';

export const mockPlayers: Player[] = [
  {
    id: 'p1',
    userId: 'u1',
    gamerTag: 'ShadowX',
    nesfId: 'NESF-26-000001',
    state: 'Lagos',
    primaryGame: 'EA SPORTS FC',
    clubId: 'c1',
    points: 2840,
    ranking: 1,
    isVerified: true,
    status: 'APPROVED',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'p2',
    userId: 'u2',
    gamerTag: 'ViperQueen',
    nesfId: 'NESF-26-000002',
    state: 'Abuja (FCT)',
    primaryGame: 'Valorant',
    points: 2150,
    ranking: 2,
    isVerified: true,
    status: 'APPROVED',
    createdAt: '2026-02-15T12:30:00Z',
  },
  {
    id: 'p3',
    userId: 'u3',
    gamerTag: 'KanoKing',
    nesfId: 'NESF-26-000003',
    state: 'Kano',
    primaryGame: 'Call of Duty Mobile',
    clubId: 'c2',
    points: 1980,
    ranking: 3,
    isVerified: true,
    status: 'APPROVED',
    createdAt: '2026-03-01T09:15:00Z',
  }
];

export const mockClubs: Club[] = [
  {
    id: 'c1',
    name: 'Lagos Titans',
    slug: 'lagos-titans',
    state: 'Lagos',
    foundedYear: 2023,
    description: 'The premier esports organization based in Lagos, dominating fighting games and sports titles.',
    isVerified: true,
    points: 5420,
    ranking: 1,
    createdAt: '2023-05-12T00:00:00Z'
  },
  {
    id: 'c2',
    name: 'Northern Wolves',
    slug: 'northern-wolves',
    state: 'Kano',
    foundedYear: 2024,
    description: 'Leading the charge for Northern Nigeria in mobile esports.',
    isVerified: true,
    points: 4100,
    ranking: 2,
    createdAt: '2024-01-20T00:00:00Z'
  }
];

export const mockCompetitions: Competition[] = [
  {
    id: 'comp1',
    name: 'Nigeria Esports Championship 2026',
    slug: 'nigeria-esports-championship-2026',
    game: 'EA SPORTS FC',
    level: 'NATIONAL',
    startDate: '2026-09-01T00:00:00Z',
    endDate: '2026-09-15T00:00:00Z',
    prizePool: '₦5,000,000',
    status: 'UPCOMING',
    location: 'Lagos Esports Arena',
    isOnline: false
  },
  {
    id: 'comp2',
    name: 'NESF Mobile Community Series',
    slug: 'nesf-mobile-community-series',
    game: 'Call of Duty Mobile',
    level: 'STATE',
    startDate: '2026-08-01T00:00:00Z',
    endDate: '2026-08-30T00:00:00Z',
    prizePool: '₦1,000,000',
    status: 'ONGOING',
    location: 'Online',
    isOnline: true
  }
];

export const mockNews: News[] = [
  {
    id: 'n1',
    title: 'NESF Announces 2026 National Championship Dates',
    slug: 'nesf-announces-2026-national-championship-dates',
    excerpt: 'The biggest esports event in Nigeria is back. Find out the dates and how to register.',
    content: 'Full content goes here...',
    category: 'Competitions',
    publishedAt: '2026-07-28T14:00:00Z'
  },
  {
    id: 'n2',
    title: 'Lagos Titans Secure Funding for New Training Facility',
    slug: 'lagos-titans-secure-funding-new-facility',
    excerpt: 'Lagos Titans esports club has announced a major investment round.',
    content: 'Full content goes here...',
    category: 'Clubs',
    publishedAt: '2026-08-02T10:00:00Z'
  }
];

export const mockStates: StateAssociation[] = [
  { id: 's1', name: 'Lagos', slug: 'lagos', coordinatorName: 'Tunde Bakare', contactEmail: 'lagos@nesf.ng' },
  { id: 's2', name: 'Abuja (FCT)', slug: 'fct', coordinatorName: 'Sarah Musa', contactEmail: 'fct@nesf.ng' },
  { id: 's3', name: 'Kano', slug: 'kano', coordinatorName: 'Ibrahim Ali', contactEmail: 'kano@nesf.ng' },
  { id: 's4', name: 'Rivers', slug: 'rivers', coordinatorName: 'Chidi Okoro', contactEmail: 'rivers@nesf.ng' },
];

export const mockMatches: Match[] = [
  {
    id: 'm1',
    competitionId: 'comp2',
    player1Id: 'p1',
    player2Id: 'p2',
    player1Score: 2,
    player2Score: 1,
    status: 'COMPLETED',
    scheduledTime: '2026-08-05T15:00:00Z',
    round: 'Quarter Finals'
  },
  {
    id: 'm2',
    competitionId: 'comp2',
    player1Id: 'p3',
    player2Id: 'p1',
    status: 'SCHEDULED',
    scheduledTime: '2026-08-10T16:00:00Z',
    round: 'Semi Finals'
  }
];

export const mockTransfers: Transfer[] = [
  {
    id: 't1',
    playerId: 'p2',
    toClubId: 'c1',
    status: 'PENDING',
    requestDate: '2026-08-01T10:00:00Z',
  }
];

export const mockCertificates: Certificate[] = [
  {
    id: 'cert1',
    userId: 'u1',
    type: 'REFEREE',
    level: 'National Level 1',
    issueDate: '2025-01-15T00:00:00Z',
    expiryDate: '2027-01-15T00:00:00Z',
    certificateId: 'NESF-REF-25-001'
  }
];

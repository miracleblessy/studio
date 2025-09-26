export interface Avatar {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export interface User {
  id: string;
  name: string;
  avatarId: string;
  points: number;
}

export type ChoreStatus = 'available' | 'claimed' | 'completed';

export interface Chore {
  id: string;
  title: string;
  description: string;
  points: number;
  icon: string;
  status: ChoreStatus;
  claimedBy?: string | null;
}

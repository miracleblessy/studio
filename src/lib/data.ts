import type { User, Chore } from './types';
import { PlaceHolderImages } from './placeholder-images';
import type { ImagePlaceholder } from './placeholder-images';

export const AVATARS: ImagePlaceholder[] = PlaceHolderImages;

export const USERS: User[] = [
  { id: 'user-1', name: 'Alex', avatarId: 'avatar1', points: 150 },
  { id: 'user-2', name: 'Jordan', avatarId: 'avatar2', points: 120 },
  { id: 'user-3', name: 'Taylor', avatarId: 'avatar3', points: 95 },
  { id: 'user-4', name: 'Casey', avatarId: 'avatar4', points: 70 },
  { id: 'user-5', name: 'Riley', avatarId: 'avatar5', points: 50 },
];

export const CHORES: Chore[] = [
  {
    id: 'chore-1',
    title: 'Clean the Kitchen',
    description: 'Wipe down all counters, clean the sink, and sweep the floor.',
    points: 25,
    icon: 'dishes',
    status: 'available',
  },
  {
    id: 'chore-2',
    title: 'Take Out the Trash',
    description: 'Empty all trash bins in the house and take them to the curb.',
    points: 10,
    icon: 'trash',
    status: 'available',
  },
  {
    id: 'chore-3',
    title: 'Water the Plants',
    description: 'Water all indoor and outdoor plants.',
    points: 15,
    icon: 'plant',
    status: 'claimed',
    claimedBy: 'user-2',
  },
  {
    id: 'chore-4',
    title: 'Organize the Living Room',
    description: 'Tidy up the living room, fold blankets, and arrange pillows.',
    points: 20,
    icon: 'livingroom',
    status: 'available',
  },
  {
    id: 'chore-5',
    title: 'Clean the Bathroom',
    description: 'Clean the toilet, sink, and shower. Mop the floor.',
    points: 30,
    icon: 'bathroom',
    status: 'completed',
    claimedBy: 'user-1'
  },
  {
    id: 'chore-6',
    title: 'Walk the Dog',
    description: 'Take the dog for a 30-minute walk around the neighborhood.',
    points: 20,
    icon: 'dog',
    status: 'available',
  },
];

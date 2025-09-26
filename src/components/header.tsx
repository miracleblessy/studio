import type { User } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Award } from 'lucide-react';

interface HeaderProps {
  user: User;
}

export default function Header({ user }: HeaderProps) {
  const userAvatar = PlaceHolderImages.find(img => img.id === user.avatarId);

  return (
    <header className="bg-card shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary"
            >
                <path d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                <path d="m12 6 0.265 0.535a0.5 0.5 0 0 0 0.47 0.265L13 7l-0.535 0.265A0.5 0.5 0 0 0 12 8l-0.265 -0.535A0.5 0.5 0 0 0 11 7l0.535 -0.265A0.5 0.5 0 0 0 12 6" fill="hsl(var(--accent))" stroke="hsl(var(--accent))" />
            </svg>
            <h1 className="text-2xl font-bold text-foreground font-headline">Chore Quest</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-semibold text-foreground">{user.name}</p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Award className="h-4 w-4 text-accent" />
              <span>{user.points} Points</span>
            </div>
          </div>
          <Avatar className="h-12 w-12 border-2 border-primary">
            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={user.name} />}
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}

import type { User } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

interface LeaderboardProps {
  users: User[];
}

const Medal = ({ rank }: { rank: number }) => {
  if (rank === 1) return <span title="1st Place">🥇</span>;
  if (rank === 2) return <span title="2nd Place">🥈</span>;
  if (rank === 3) return <span title="3rd Place">🥉</span>;
  return null;
};

export default function Leaderboard({ users }: LeaderboardProps) {
  return (
    <div className="bg-card rounded-lg shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-1/4">Rank</TableHead>
            <TableHead className="w-1/2">User</TableHead>
            <TableHead className="w-1/4 text-right">Points</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user, index) => {
            const rank = index + 1;
            const userAvatar = PlaceHolderImages.find(img => img.id === user.avatarId);
            return (
              <TableRow key={user.id}>
                <TableCell className="font-medium text-lg">
                  <div className="flex items-center gap-2">
                    <span>{rank}</span>
                    <Medal rank={rank} />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={user.name} />}
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-semibold">{user.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-semibold text-primary">{user.points}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

import type { Chore, User } from '@/lib/types';
import ChoreCard from './chore-card';

interface ChoreListProps {
  chores: Chore[];
  currentUser: User;
  onClaimChore: (choreId: string) => void;
  onSubmitForVerification: (chore: Chore) => void;
}

export default function ChoreList({
  chores,
  currentUser,
  onClaimChore,
  onSubmitForVerification,
}: ChoreListProps) {
  if (chores.length === 0) {
    return (
      <div className="text-center py-16 bg-card rounded-lg shadow-sm">
        <h3 className="text-xl font-semibold text-muted-foreground">No chores available!</h3>
        <p className="text-muted-foreground">Looks like everything is done. Great job!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {chores.map(chore => (
        <ChoreCard
          key={chore.id}
          chore={chore}
          currentUser={currentUser}
          onClaimChore={onClaimChore}
          onSubmitForVerification={onSubmitForVerification}
        />
      ))}
    </div>
  );
}

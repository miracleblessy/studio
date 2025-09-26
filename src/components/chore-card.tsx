import type { Chore, User } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChoreIcon } from '@/components/chore-icons';
import { Award, CheckCircle2, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChoreCardProps {
  chore: Chore;
  currentUser: User;
  onClaimChore: (choreId: string) => void;
  onSubmitForVerification: (chore: Chore) => void;
}

export default function ChoreCard({
  chore,
  currentUser,
  onClaimChore,
  onSubmitForVerification,
}: ChoreCardProps) {
  const isClaimedByCurrentUser = chore.claimedBy === currentUser.id;

  const renderFooter = () => {
    switch (chore.status) {
      case 'available':
        return (
          <Button onClick={() => onClaimChore(chore.id)} className="w-full">
            Claim Chore
          </Button>
        );
      case 'claimed':
        if (isClaimedByCurrentUser) {
          return (
            <Button onClick={() => onSubmitForVerification(chore)} className="w-full">
              Submit for Verification
            </Button>
          );
        }
        return (
          <div className="flex items-center gap-2 text-sm text-muted-foreground w-full">
            <UserCheck className="h-4 w-4" />
            <span>Claimed by another user</span>
          </div>
        );
      case 'completed':
        return (
          <div className="flex items-center gap-2 text-sm text-green-600 w-full font-semibold">
            <CheckCircle2 className="h-5 w-5" />
            <span>Completed!</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Card className={cn("flex flex-col transition-all hover:shadow-lg", chore.status === 'completed' && 'bg-muted/50 opacity-70')}>
      <CardHeader className="flex-row items-start gap-4 space-y-0">
        <div className="w-16 h-16 flex-shrink-0">
            <ChoreIcon icon={chore.icon} className="w-full h-full" />
        </div>
        <div className="flex-grow">
          <CardTitle className="font-headline text-xl mb-1">{chore.title}</CardTitle>
          <CardDescription>{chore.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <Badge variant="outline" className="bg-accent/20 border-accent/50 text-accent-foreground">
          <Award className="h-4 w-4 mr-1 text-accent" />
          {chore.points} Points
        </Badge>
      </CardContent>
      <CardFooter>
        {renderFooter()}
      </CardFooter>
    </Card>
  );
}

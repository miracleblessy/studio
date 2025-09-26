"use client";

import { useState, useMemo } from 'react';
import type { Chore, User } from '@/lib/types';
import { USERS, CHORES } from '@/lib/data';
import Header from '@/components/header';
import ChoreList from '@/components/chore-list';
import Leaderboard from '@/components/leaderboard';
import ChoreVerificationDialog from '@/components/chore-verification-dialog';
import ChoreCompletedDialog from '@/components/chore-completed-dialog';
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [users, setUsers] = useState<User[]>(USERS);
  const [chores, setChores] = useState<Chore[]>(CHORES);
  const [currentUser] = useState<User>(users[0]);

  const [isVerificationOpen, setVerificationOpen] = useState(false);
  const [isCompletionOpen, setCompletionOpen] = useState(false);
  const [selectedChore, setSelectedChore] = useState<Chore | null>(null);
  const [completedChorePoints, setCompletedChorePoints] = useState(0);

  const { toast } = useToast();

  const handleClaimChore = (choreId: string) => {
    setChores(prevChores =>
      prevChores.map(chore =>
        chore.id === choreId && chore.status === 'available'
          ? { ...chore, status: 'claimed', claimedBy: currentUser.id }
          : chore
      )
    );
  };

  const handleSubmitForVerification = (chore: Chore) => {
    setSelectedChore(chore);
    setVerificationOpen(true);
  };

  const handleVerificationComplete = (
    choreId: string,
    isCompleted: boolean,
    reason: string
  ) => {
    setVerificationOpen(false);
    const choreToUpdate = chores.find(c => c.id === choreId);
    if (!choreToUpdate) return;

    if (isCompleted) {
      setChores(prevChores =>
        prevChores.map(c =>
          c.id === choreId
            ? { ...c, status: 'completed' }
            : c
        )
      );
      setUsers(prevUsers =>
        prevUsers.map(u =>
          u.id === currentUser.id
            ? { ...u, points: u.points + choreToUpdate.points }
            : u
        )
      );
      setCompletedChorePoints(choreToUpdate.points);
      setCompletionOpen(true);
    } else {
      setChores(prevChores =>
        prevChores.map(c =>
          c.id === choreId
            ? { ...c, status: 'available', claimedBy: null }
            : c
        )
      );
      toast({
        variant: "destructive",
        title: "Chore Not Approved",
        description: reason,
      });
    }
    setSelectedChore(null);
  };

  const sortedUsers = useMemo(() => {
    return [...users].sort((a, b) => b.points - a.points);
  }, [users]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header user={users.find(u => u.id === currentUser.id) || currentUser} />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-foreground/90 mb-6 font-headline">Available Chores</h2>
            <ChoreList
              chores={chores}
              currentUser={currentUser}
              onClaimChore={handleClaimChore}
              onSubmitForVerification={handleSubmitForVerification}
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground/90 mb-6 font-headline">Leaderboard</h2>
            <Leaderboard users={sortedUsers} />
          </div>
        </div>
      </main>

      {selectedChore && (
        <ChoreVerificationDialog
          isOpen={isVerificationOpen}
          setIsOpen={setVerificationOpen}
          chore={selectedChore}
          onVerificationComplete={handleVerificationComplete}
        />
      )}
      
      <ChoreCompletedDialog
        isOpen={isCompletionOpen}
        setIsOpen={setCompletionOpen}
        points={completedChorePoints}
      />
    </div>
  );
}

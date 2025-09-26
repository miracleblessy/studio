"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Award } from 'lucide-react';

interface ChoreCompletedDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  points: number;
}

const Confetti = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {Array.from({ length: 10 }).map((_, i) => (
      <div key={i} className="confetti" style={{ 
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 5}s`,
        transform: `scale(${Math.random() * 0.5 + 0.5})`,
      }} />
    ))}
  </div>
);

export default function ChoreCompletedDialog({
  isOpen,
  setIsOpen,
  points,
}: ChoreCompletedDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px] text-center overflow-hidden">
        {isOpen && <Confetti />}
        <DialogHeader className="items-center">
            <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center">
                <Award className="h-12 w-12 text-primary" strokeWidth={1.5} />
            </div>
          <DialogTitle className="text-2xl font-headline mt-4">Chore Complete!</DialogTitle>
          <DialogDescription className="text-base">
            You've earned
          </DialogDescription>
        </DialogHeader>
        <div className="my-4">
          <p className="text-5xl font-bold text-accent">+{points}</p>
          <p className="text-lg font-semibold text-accent/80">Points</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

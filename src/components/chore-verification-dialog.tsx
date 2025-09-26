"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import type { Chore } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { verifyChore } from '@/lib/actions';
import { Loader2, Upload } from 'lucide-react';

interface ChoreVerificationDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  chore: Chore;
  onVerificationComplete: (choreId: string, isCompleted: boolean, reason: string) => void;
}

export default function ChoreVerificationDialog({
  isOpen,
  setIsOpen,
  chore,
  onVerificationComplete,
}: ChoreVerificationDialogProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 4 * 1024 * 1024) { // 4MB limit for Genkit
        setError("File is too large. Please upload an image under 4MB.");
        return;
      }
      setFile(selectedFile);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file || !preview) {
      setError("Please upload a photo of your completed chore.");
      return;
    }
    
    setIsVerifying(true);
    setError(null);
    try {
      const result = await verifyChore(chore.description, preview);
      onVerificationComplete(chore.id, result.isCompleted, result.reason);
    } catch (e) {
      onVerificationComplete(chore.id, false, "An unexpected error occurred.");
    } finally {
      setIsVerifying(false);
      resetState();
    }
  };

  const resetState = () => {
    setFile(null);
    setPreview(null);
    setError(null);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      resetState();
    }
    setIsOpen(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Verify Chore Completion</DialogTitle>
          <DialogDescription>
            Upload a photo of your completed chore: "{chore.title}"
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Input id="picture" type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="hidden" />
            <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full">
              <Upload className="mr-2 h-4 w-4" />
              {file ? 'Change Photo' : 'Choose Photo'}
            </Button>
            {preview && (
              <div className="mt-4 w-full aspect-video rounded-md overflow-hidden relative border">
                <Image src={preview} alt="Chore preview" layout="fill" objectFit="cover" />
              </div>
            )}
            {error && <p className="text-sm text-destructive mt-2">{error}</p>}
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={() => handleOpenChange(false)} disabled={isVerifying}>
            Cancel
          </Button>
          <Button type="submit" onClick={handleSubmit} disabled={!file || isVerifying}>
            {isVerifying ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              'Submit for Verification'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

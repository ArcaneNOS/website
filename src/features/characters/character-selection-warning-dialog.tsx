"use client";

import { AlertTriangle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArcaneButton } from "@/components/ui/arcane-button";

interface CharacterSelectionWarningDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  message: string;
  actionLabel: string;
}

export function CharacterSelectionWarningDialog({
  open,
  onOpenChange,
  title,
  message,
  actionLabel,
}: CharacterSelectionWarningDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[360px] rounded-[12px] border border-[#9cc7ff] bg-white px-5 py-6 text-center shadow-[0_18px_48px_rgba(4,16,48,0.28)]"
        showCloseButton
      >
        <div className="mx-auto flex size-[44px] items-center justify-center rounded-full bg-[#fff4d4] text-[#c47a00]">
          <AlertTriangle className="size-[24px]" strokeWidth={2.4} />
        </div>
        <DialogTitle className="mt-2 text-[22px] font-bold leading-tight text-[#06142e]">
          {title}
        </DialogTitle>
        <DialogDescription className="text-[14px] font-semibold leading-6 text-[#52618b]">
          {message}
        </DialogDescription>
        <div className="mt-1 flex justify-center">
          <ArcaneButton
            type="button"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            {actionLabel}
          </ArcaneButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}

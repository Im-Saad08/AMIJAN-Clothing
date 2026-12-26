"use client";

import React, { useEffect, useRef } from "react";

const PLACEMENT = {
  right: "overlay-right mr-0 ml-auto h-dvh max-h-none w-full max-w-md",
  left: "overlay-left mr-auto ml-0 h-dvh max-h-none w-[88%] max-w-sm",
  top: "overlay-top mt-0 mb-auto max-h-[88dvh] w-full max-w-none",
  center: "overlay-center m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl",
} as const;

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  label: string;
  placement: keyof typeof PLACEMENT;
  children: React.ReactNode;
}

/**
 * Every panel that opens over the page. The native <dialog> supplies focus
 * containment, Escape, the back gesture and returning focus to the trigger.
 */
export function Overlay({ open, onClose, label, placement, children }: OverlayProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        // The content fills the dialog, so only the backdrop can be the target.
        if (e.target === e.currentTarget) onClose();
      }}
      className={`overlay bg-white p-0 text-ink ${PLACEMENT[placement]}`}
    >
      {children}
    </dialog>
  );
}

"use client";

import React, { useEffect, useRef } from "react";

/** Below 48rem the side panels come up from the bottom edge as sheets. */
const SHEET = "(width < 48rem)";

const SHEET_CLASS =
  "overlay-sheet max-md:mt-auto max-md:mb-0 max-md:h-fit max-md:max-h-[92dvh] max-md:w-full max-md:max-w-none max-md:rounded-t-[1.25rem] md:h-dvh md:max-h-none";

const PLACEMENT = {
  right: `overlay-right ${SHEET_CLASS} md:mr-0 md:ml-auto md:w-full md:max-w-md`,
  left: `overlay-left ${SHEET_CLASS} md:mr-auto md:ml-0 md:w-full md:max-w-sm`,
  top: "overlay-top mt-0 mb-auto max-h-[88dvh] w-full max-w-none max-md:h-dvh max-md:max-h-none",
  center: "overlay-center m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl",
} as const;

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  label: string;
  /** Where the panel sits from tablets up. `left` and `right` are bottom sheets on phones. */
  placement: keyof typeof PLACEMENT;
  children: React.ReactNode;
}

/**
 * Every panel that opens over the page. The native <dialog> supplies focus
 * containment, Escape, the back gesture and returning focus to the trigger.
 *
 * On phones a sheet can also be pulled down to close it, by its grip or by
 * anything inside it marked `data-sheet-drag` (its title bar).
 */
export function Overlay({ open, onClose, label, placement, children }: OverlayProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const drag = useRef({ id: -1, startY: 0, y: 0, time: 0, speed: 0 });
  const isSheet = placement === "left" || placement === "right";

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const letGo = (dialog: HTMLDialogElement, cancelled: boolean) => {
    const { startY, y, speed } = drag.current;
    drag.current.id = -1;
    // Both go in the same breath as close(), so the sheet leaves from where the hand left it.
    delete dialog.dataset.dragging;
    dialog.style.removeProperty("translate");
    const pulled = y - startY;
    if (!cancelled && (pulled > dialog.offsetHeight * 0.3 || (pulled > 24 && speed > 0.5))) {
      dialog.close();
    }
  };

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        // The content fills the dialog, so only the backdrop can be the target. The position
        // is checked too, because letting go of a dragged sheet also counts as a click on it.
        if (e.target !== e.currentTarget) return;
        const box = e.currentTarget.getBoundingClientRect();
        const inside =
          e.clientX >= box.left &&
          e.clientX <= box.right &&
          e.clientY >= box.top &&
          e.clientY <= box.bottom;
        if (!inside) onClose();
      }}
      onPointerDown={(e) => {
        const target = e.target as HTMLElement;
        if (!isSheet || e.button !== 0 || !window.matchMedia(SHEET).matches) return;
        if (!target.closest("[data-sheet-drag]") || target.closest("a, button, input")) return;
        drag.current = {
          id: e.pointerId,
          startY: e.clientY,
          y: e.clientY,
          time: e.timeStamp,
          speed: 0,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.dataset.dragging = "";
      }}
      onPointerMove={(e) => {
        const hand = drag.current;
        if (hand.id !== e.pointerId) return;
        const elapsed = Math.max(e.timeStamp - hand.time, 1);
        hand.speed = hand.speed * 0.6 + ((e.clientY - hand.y) / elapsed) * 0.4;
        hand.y = e.clientY;
        hand.time = e.timeStamp;
        e.currentTarget.style.translate = `0 ${Math.max(0, hand.y - hand.startY)}px`;
      }}
      onPointerUp={(e) => {
        if (drag.current.id === e.pointerId) letGo(e.currentTarget, false);
      }}
      onPointerCancel={(e) => {
        if (drag.current.id === e.pointerId) letGo(e.currentTarget, true);
      }}
      className={`overlay bg-white p-0 text-ink ${PLACEMENT[placement]}`}
    >
      {isSheet && (
        <div data-sheet-drag className="sheet-grip" aria-hidden>
          <span className="block h-1 w-11 rounded-full bg-peach" />
        </div>
      )}
      {children}
    </dialog>
  );
}

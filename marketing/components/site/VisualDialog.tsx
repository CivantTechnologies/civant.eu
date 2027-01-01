"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type VisualDialogProps = {
  title: string;
  children: ReactNode;
  reflow?: boolean;
  onClose: () => void;
};

// Shared by source diagrams and product captures. Native modal behaviour
// handles Escape, keyboard containment and restoring focus to the trigger.
export function VisualDialog({ title, children, onClose, reflow = false }: VisualDialogProps) {
  const panel = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [zoom, setZoom] = useState(() => !reflow && window.matchMedia("(max-width: 760px)").matches);

  useEffect(() => {
    const dialog = panel.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>(".screenshot-lightbox-close")?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={panel}
      onClose={onClose}
      className="screenshot-lightbox"
      aria-labelledby={titleId}
    >
      <div
        className="screenshot-lightbox-backdrop"
        aria-hidden="true"
        onClick={() => panel.current?.close()}
      />
      <div className="screenshot-lightbox-panel">
        <div className="screenshot-lightbox-topbar">
          <span id={titleId} className="screenshot-lightbox-title">{title}</span>
          <button
            type="button"
            className="screenshot-lightbox-zoom"
            onClick={() => setZoom(value => !value)}
          >
            {zoom ? "Fit to screen" : "Zoom in"}
          </button>
          <button
            type="button"
            className="screenshot-lightbox-close"
            onClick={() => panel.current?.close()}
          >
            Close
          </button>
        </div>
        <div
          className="screenshot-lightbox-scroll"
          aria-label="Image detail"
          role="region"
          tabIndex={0}
        >
          <div className="screenshot-lightbox-content" data-zoom={zoom} data-reflow={reflow || undefined}>
            {children}
          </div>
        </div>
      </div>
    </dialog>
  );
}

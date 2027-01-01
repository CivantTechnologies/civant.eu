"use client";

import { Maximize2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { VisualDialog } from "./VisualDialog";
import styles from "./GuidePlate.module.css";

export function ArticleExpandableVisual({
  children, title, caption,
}: { children: ReactNode; title: string; caption?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <figure className={styles.figure}>
      <div className={styles.spread}>
        {children}
        <button type="button" className={styles.expand} aria-label={`Expand article visual: ${title}`}
          aria-haspopup="dialog" onClick={() => setOpen(true)}>
          <Maximize2 size={16} aria-hidden /> Expand
        </button>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
      {open && (
        <VisualDialog title={title} onClose={() => setOpen(false)} reflow>
          <div className={styles.paper}>{children}</div>
        </VisualDialog>
      )}
    </figure>
  );
}

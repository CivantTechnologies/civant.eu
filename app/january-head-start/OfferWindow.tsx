"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useJanuaryWindow } from "../../components/site/useJanuaryWindow";
import styles from "./JanuaryHeadStart.module.css";

export function OfferWindow({ children }: { children: ReactNode }) {
  const status = useJanuaryWindow();
  if (status !== "closed") return children;
  return (
    <section className={styles.hero} id="fit-call">
      <div className={styles.container}>
        <p className={styles.audience}>January Head Start</p>
        <h1>Requests closed on 15 January 2027.</h1>
        <p className={styles.lead}>Already have a written offer? The deadline on your order still applies.</p>
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} href="/pricing">View Summit pricing</Link>
          <Link className={styles.textLink} href="/legal/january-head-start-2027">Promotion terms</Link>
        </div>
      </div>
    </section>
  );
}

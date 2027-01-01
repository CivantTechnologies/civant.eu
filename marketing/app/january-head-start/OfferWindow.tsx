"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useJanuaryWindow } from "../../components/site/useJanuaryWindow";
import { januaryStatus, januaryView, type JanuaryStatus } from "../../lib/campaign";
import { Mail } from "lucide-react";
import styles from "./JanuaryHeadStart.module.css";

export function OfferWindow({ children, serverStatus }: { children: ReactNode; serverStatus: JanuaryStatus }) {
  const browser = useJanuaryWindow("requests");
  const status = januaryView(serverStatus, browser);
  if (status === "open") return children;
  const upcoming = status === "upcoming";
  return (
    <section className={styles.hero} id="fit-call">
      <div className={styles.container}>
        <p className={styles.audience}>January Head Start</p>
        <h1>{upcoming ? "Requests open on 15 December 2026." : "Requests closed on 15 January 2027."}</h1>
        {upcoming ? (
          <p className={styles.lead}>One month of Summit and three sessions with Civant’s founder for €699 excluding VAT. Summit renews at €699 per month excluding VAT unless cancelled. Applications close at 23:59 Dublin time on 15 January 2027.</p>
        ) : (
          <>
            <p className={styles.lead}>Already have a written offer? The deadline on your order still applies.</p>
            <a className={styles.textLink} href="mailto:hello@civant.eu?subject=Existing%20January%20Head%20Start%20offer">Email hello@civant.eu about an existing offer</a>
          </>
        )}
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} href="/pricing">View Summit pricing</Link>
          <Link className={styles.textLink} href="/legal/january-head-start-2027">Promotion terms</Link>
        </div>
      </div>
    </section>
  );
}


// No submission or reservation occurs here. Until the browser verifies the
// date, including without JS, offer a general question with a dated deadline.
export function FitCallEmail() {
  const open = useJanuaryWindow("requests") === "open";
  const subject = open
    ? "January Head Start 2027 | Request for a 20-minute fit call"
    : "January Head Start 2027 enquiry";
  return (
    <div className={styles.fitEmail}>
      <a className={styles.primaryButton} href={"mailto:hello@civant.eu?subject=" + encodeURIComponent(subject)}
        aria-describedby="fit-email-hint" onClick={event => {
          if (open && januaryStatus() !== "open") event.preventDefault();
        }}>
        {open ? "Email a fit call request" : "Email about January Head Start"} <Mail size={18} aria-hidden />
      </a>
      <p id="fit-email-hint">Send your message in your email app or write directly to <span>hello@civant.eu</span> by 23:59 Dublin time on 15 January 2027.</p>
    </div>
  );
}

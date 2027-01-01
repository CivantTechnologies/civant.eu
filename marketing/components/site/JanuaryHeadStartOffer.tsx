"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useJanuaryFull } from "../../app/january-head-start/useJanuaryFull";
import { useJanuaryWindow } from "./useJanuaryWindow";
import styles from "./JanuaryHeadStartOffer.module.css";

const offerPath = "/january-head-start";

function SeedcornAnnouncement() {
  return (
    <Link
      href="/press/seedcorn-regional-finalist-2026"
      className="home-announcement"
      aria-label="Civant named Seedcorn Regional Finalist 2026. Read the announcement."
    >
      <span className="home-announcement-inner">
        <span className="home-announcement-copy">
          <strong>Civant named Seedcorn Regional Finalist 2026</strong>
          <span>
            One of three B2B finalists for Connacht and Leinster.
          </span>
        </span>
        <span className="home-announcement-cta">
          Read the announcement
          <ArrowRight aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

export function HomeAnnouncement() {
  const full = useJanuaryFull();
  const status = useJanuaryWindow();
  if (status === "pending") return <div aria-hidden className={styles.reserve} />;
  if (status !== "open") return <SeedcornAnnouncement />;

  return (
      <Link href={full ? offerPath + "#fit-call" : offerPath} className={styles.banner}>
        <span className={styles.inner}>
          <span className={styles.label}>
            <strong>January Head Start</strong>
            <span className={styles.deadline}>
              {full ? "Waiting list only" : <><span>Limited places </span>until <time dateTime="2027-01-15">15 January</time></>}
            </span>
          </span>
          <span className={styles.cta}>{full ? "Join waiting list" : "See the package"} <ArrowRight size={17} aria-hidden="true" /></span>
        </span>
      </Link>
  );
}

export function SummitPreviewLabel() {
  const full = useJanuaryFull();
  const visible = useJanuaryWindow() === "open";
  if (!visible) return "For teams";

  return (
    <Link href={offerPath} className={styles.available}>
      {full ? "Join the January waiting list" : "Explore January Head Start"} <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}

export function JanuarySummitOffer() {
  const full = useJanuaryFull();
  const visible = useJanuaryWindow() === "open";
  if (!visible) return null;

  return (
    <Link className={styles.offer} href={offerPath}>
      <strong>January Head Start</strong>
      <span>{full ? "New requests go on the waiting list." : "3 founder sessions, 3 sourced briefs and 1 action plan at no extra cost. Request a fit call for this offer."}</span>
      <span className={styles.offerLink}>{full ? "Join waiting list" : "See the package"} <ArrowRight size={16} aria-hidden="true" /></span>
    </Link>
  );
}

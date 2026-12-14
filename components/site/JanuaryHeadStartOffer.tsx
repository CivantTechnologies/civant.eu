"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
        <span className="home-announcement-badge" aria-hidden="true">
          <Image
            src="/images/press/seedcorn-regional-finalist-2026-stamp.png"
            alt=""
            width={720}
            height={720}
          />
        </span>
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
  const visible = useJanuaryWindow() === "open";
  if (!visible) return <SeedcornAnnouncement />;

  const details = (
    <>
      <strong>Which public buyers should you prioritise in 2027?</strong>
      <span className={styles.benefits}>
        <span>3 working sessions with Civant’s founder.</span>{" "}
        <span>3 sourced briefs. 1 action plan.</span>{" "}
        <span>All included in your first month of Summit.</span>
      </span>
    </>
  );

  return (
    <>
      <Link href={offerPath} className={styles.banner}>
        <span className={styles.inner}>
          <span className={styles.label}>
            <strong>January Head Start</strong>
            <span className={styles.deadline}>
              <span>Limited places </span>until <time dateTime="2027-01-15">15 January</time>
            </span>
          </span>
          <span className={styles.message}>{details}</span>
          <span className={styles.cta}>See the package <ArrowRight size={17} aria-hidden="true" /></span>
        </span>
      </Link>
      {/* On mobile the details scroll behind the sticky row, with one tab stop for the offer. */}
      <Link href={offerPath} className={styles.mobileDetails} tabIndex={-1}>
        {details}
      </Link>
    </>
  );
}

export function SummitPreviewLabel() {
  const visible = useJanuaryWindow() === "open";
  if (!visible) return "Most popular";

  return (
    <Link href={offerPath} className={styles.available}>
      January Head Start available <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}

export function JanuarySummitOffer() {
  const visible = useJanuaryWindow() === "open";
  if (!visible) return null;

  return (
    <Link className={styles.offer} href={offerPath}>
      <strong>January Head Start</strong>
      <span>3 founder sessions, 3 sourced briefs and 1 action plan at no extra cost. Request a fit call for this offer. Standard checkout is separate.</span>
      <span className={styles.offerLink}>See the package <ArrowRight size={16} aria-hidden="true" /></span>
    </Link>
  );
}

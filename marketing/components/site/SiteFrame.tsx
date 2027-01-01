"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { CookieDesk, CookieSettingsLink } from "./CookieSettings";
import { Navbar } from "./Navbar";
import { HomeAnnouncement } from "./JanuaryHeadStartOffer";
import { useJanuaryFull } from "../../app/january-head-start/useJanuaryFull";
import { useJanuaryWindow } from "./useJanuaryWindow";
import { Footer, useCopyrightYear } from "./Footer";
import { CIVANT_COMPANY_NUMBER, CIVANT_LEGAL_NAME } from "../../lib/brand";
import styles from "./SiteFrame.module.css";

const campaignLinks = [
  { href: "/january-head-start#what-you-get", label: "The package" },
  { href: "/january-head-start#inside-brief", label: "The sessions" },
];

function CampaignAction() {
  const full = useJanuaryFull();
  return <a className={styles.cta} href="/january-head-start#fit-call">
    <span>{full ? "Join waiting list" : "Request a call"}</span>
    <ArrowUpRight size={18} aria-hidden="true" />
  </a>;
}

export function SiteFrame({ children, buildYear }: { children: ReactNode; buildYear: number }) {
  const pathname = (usePathname() ?? "").replace(/\/$/, "") || "/";
  const isJanuaryCampaign = ["/january-head-start", "/legal/january-head-start-2027"].includes(pathname);

  const windowStatus = useJanuaryWindow();
  if (isJanuaryCampaign) return children;
  return <PublicFrame pathname={pathname} buildYear={buildYear} promotion={pathname === "/" && windowStatus === "open"}>
    {children}
  </PublicFrame>;
}

type FrameProps = { children: ReactNode; buildYear: number };

function PublicFrame({children, buildYear, pathname, promotion}: FrameProps & {pathname:string; promotion?:boolean}) {
  // Only Home has a dedicated inline slot. Preserve other heroes and forms during hydration.
  return (
    <div className="site-shell" data-promotion={promotion || undefined}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <Navbar />
      <noscript><nav className={styles.simple} aria-label="Essential pages">
        <Link prefetch={false} href="/">Home</Link><Link prefetch={false} href="/platform">Platform</Link><Link prefetch={false} href="/pricing">Pricing</Link>
        <Link prefetch={false} href="/resources">Resources</Link><Link prefetch={false} href="/contact">Contact</Link>
      </nav></noscript>
      {pathname === "/" && <HomeAnnouncement />}
      <main className="page-main" id="main-content" tabIndex={-1}>{children}</main>
      {pathname !== "/" && <CookieDesk />}
      <Footer key={pathname} year={buildYear} />
    </div>
  );
}

export function JanuaryFrame({ children, buildYear, openAtRender }: FrameProps & {openAtRender:boolean}) {
  const year=useCopyrightYear(buildYear);
  const status = useJanuaryWindow("requests");
  const path = usePathname() ?? "/january-head-start";
  if (!openAtRender || status === "closed" || status === "upcoming") {
    return <PublicFrame pathname={path} buildYear={buildYear}>{children}</PublicFrame>;
  }

  return (
    <div className={`site-shell ${styles.campaign}`}>
      <a className={styles.skipLink} href="#campaign-content">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href="/" aria-label="Civant home">
            <Image
              src="/civant-logo.png"
              alt="Civant"
              width={384}
              height={139}
              priority
              className={styles.logo}
            />
          </Link>
          <nav className={styles.navigation} aria-label="January Head Start">
            {campaignLinks.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
          </nav>
          <CampaignAction />
        </div>
      </header>
      <main className="page-main" id="campaign-content" tabIndex={-1}>{children}</main>
      <CookieDesk />
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Link href="/" aria-label="Civant home">
              <Image src="/civant-logo.png" alt="Civant" width={384} height={139} className={styles.footerLogo} />
            </Link>
            <p>WIN BEFORE THE TENDER.</p>
          </div>
          <div className={styles.footerLinks}>
            <a className={styles.email} href="mailto:hello@civant.eu">hello@civant.eu <ArrowUpRight size={17} aria-hidden="true" /></a>
            <nav aria-label="Legal and company">
              <Link href="/legal/privacy">Privacy</Link>
              <Link href="/legal/terms">Terms</Link>
              <Link href="/company">Company</Link>
              <CookieSettingsLink />
            </nav>
          </div>
        </div>
        <div className={styles.footerMeta}>
          <span>© {year} {CIVANT_LEGAL_NAME}</span>
          <span>Registered in Ireland · No. {CIVANT_COMPANY_NUMBER}</span>
          <Link prefetch={false} href="/company-details/">Company details</Link>
        </div>
      </footer>
    </div>
  );
}

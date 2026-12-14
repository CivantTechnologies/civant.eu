"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { HomeAnnouncement } from "./JanuaryHeadStartOffer";
import { useJanuaryWindow } from "./useJanuaryWindow";
import { Footer } from "./Footer";
import styles from "./SiteFrame.module.css";

const campaignLinks = [
  { href: "/january-head-start#what-you-get", label: "The package" },
  { href: "/january-head-start#inside-brief", label: "The sessions" },
];

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const isJanuaryCampaign = ["/january-head-start", "/legal/january-head-start-2027"].includes(pathname);

  const windowStatus = useJanuaryWindow();
  if (!isJanuaryCampaign || windowStatus === "closed") {
    return (
      <div className="site-shell">
        <Navbar />
        {pathname === "/" && <HomeAnnouncement />}
        <main className="page-main">{children}</main>
        <Footer />
      </div>
    );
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
          <a className={styles.cta} href="/january-head-start#fit-call">
            <span>Request a call</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </header>
      <main className="page-main" id="campaign-content" tabIndex={-1}>{children}</main>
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
            </nav>
          </div>
        </div>
        <div className={styles.footerMeta}>
          <span>© {new Date().getFullYear()} Civant Technologies Limited</span>
          <span>Registered in Ireland</span>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { yearRefreshDelay } from "../../lib/campaign";
import { walkthroughCta } from "../../lib/bookingMode";
import Image from "next/image";
import Link from "next/link";
import { CIVANT_COMPANY_NUMBER, CIVANT_LEGAL_NAME, CIVANT_LINKEDIN_URL, EXECUTIVE_EMAIL } from "../../lib/brand";
import { CookieSettingsLink } from "./CookieSettings";
import { PageContainer } from "./PageContainer";
import s from "./Footer.module.css";

const groups = [
  {
    title: "Product",
    links: [
      ["/platform/", "Platform"],
      ["/use-cases/", "Use cases"],
      ["/markets/", "Markets"],
      ["/pricing/", "Pricing"],
      ["/billing", "Account and billing"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/company/", "About Civant"],
      ["/resources/", "Resources"],
      ["/press/", "Press"],
      ["/contact/", "Contact"],
    ],
  },
  {
    title: "Talk to us",
    links: [
      ["/walkthrough/", walkthroughCta],
      ["/walkthrough/?plan=custom", "Custom plans"],
      ["/contact/#office", "Dundalk office"],
    ],
  },
] as const;

function subscribeYear(update: () => void) {
  let timer: number;
  function refresh() {
    window.clearTimeout(timer);
    timer = window.setTimeout(refresh, yearRefreshDelay(Date.now()));
    update();
  }
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  timer = window.setTimeout(refresh, yearRefreshDelay(Date.now()));
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("pageshow", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

export function useCopyrightYear(buildYear: number) {
  return useSyncExternalStore(subscribeYear, () => new Date().getUTCFullYear(), () => buildYear);
}

export function Footer({ year: buildYear }: { year: number }) {
  const year=useCopyrightYear(buildYear);
  return (
    <footer id="footer" className={`site-footer ${s.footer}`}>
      <PageContainer>
        <div className={s.top}>
          <Link className={s.brand} href="/" aria-label="Civant home">
            <Image src="/civant-logo.png" alt="Civant" width={384} height={139} />
          </Link>
          <div className={s.contact}>
            <a className={s.mail} href="mailto:hello@civant.eu">
              <span>General &amp; support</span>
              <span>hello@civant.eu</span>
            </a>
            <a className={s.mail} href={`mailto:${EXECUTIVE_EMAIL}`}
              aria-label={`AI executive assistant, ${EXECUTIVE_EMAIL}, executive enquiries and partnerships`}>
              <span>AI executive assistant</span>
              <span>{EXECUTIVE_EMAIL}</span>
            </a>
            <a className={s.social} aria-label="Civant on LinkedIn" href={CIVANT_LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
                width={18} height={18} fill="currentColor"
              >
                <path d="M5.1 8.7h3.2v10.2H5.1V8.7Zm1.6-5.1c1 0 1.8.8 1.8 1.8S7.7 7.2 6.7 7.2 4.9 6.4 4.9 5.4s.8-1.8 1.8-1.8Zm3.6 5.1h3.1v1.4h.1c.4-.8 1.5-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5v5.5h-3.2V14c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7v5h-3.2V8.7Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
          <details className={s.explore} onToggle={({ currentTarget }) => {
            if (!currentTarget.open) return;
            currentTarget.closest("footer")?.scrollIntoView({
              block: "start",
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            });
          }}>
            <summary>
              Explore Civant
              <span className={s.toggle} aria-hidden="true" />
            </summary>
            <nav className={s.directory} aria-label="Explore Civant">
              {groups.map(({ title, links }) => (
                <div key={title}>
                  <h2>{title}</h2>
                  <ul>
                    {links.map(([href, label]) => (
                      <li key={href}><Link href={href}>{label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </details>
        </div>
        <div className={s.bottom}>
          <p>
            <span>© {year} {CIVANT_LEGAL_NAME}</span>
            <span>Registered in Ireland · No. {CIVANT_COMPANY_NUMBER}</span>
          </p>
          <nav aria-label="Legal and company information">
            <Link href="/legal/privacy/">Privacy</Link>
            <CookieSettingsLink />
            <Link href="/legal/terms/">Terms</Link>
            <Link href="/legal/fair-use/">Fair use</Link>
            <Link prefetch={false} href="/company-details/">Company details</Link>
          </nav>
        </div>
      </PageContainer>
    </footer>
  );
}

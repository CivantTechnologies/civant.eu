"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { shortWalkthroughCta, walkthroughCta } from "../../lib/bookingMode";
import { PageContainer } from "./PageContainer";

const BRAND_LOGO_URL = "/civant-logo.png";

type NavLink = {
  href: string;
  label: string;
};

type NavGroup = {
  label: string;
  href: string;
  items: NavLink[];
};

const PRIMARY_NAV_GROUPS: NavGroup[] = [
  {
    label: "Platform",
    href: "/platform",
    items: [
      { href: "/platform", label: "Platform overview" },
      { href: "/platform/#competitors", label: "Competitor analysis" },
      { href: "/solutions", label: "Solutions" },
    ],
  },
  {
    label: "Use Cases",
    href: "/use-cases",
    items: [
      { href: "/use-cases", label: "Use cases" },
      { href: "/markets", label: "Markets" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    items: [
      { href: "/resources", label: "Resources library" },
      { href: "/resources/reports", label: "Forecast reports" },
    ],
  },
  {
    label: "Company",
    href: "/company",
    items: [
      { href: "/company", label: "Company" },
      { href: "/team", label: "Team" },
      { href: "/understanding-civant", label: "Understanding Civant" },
      { href: "/press", label: "Press" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const DIRECT_NAV_ITEMS: NavLink[] = [{ href: "/pricing", label: "Pricing" }];

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() ?? "";
  const onWalkthrough = isActivePath(pathname, "/walkthrough");
  const actionHref = "/walkthrough/";
  const actionText = walkthroughCta;
  const [disclosure, setDisclosure] = useState<{ href: string; pinned: boolean } | null>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);
  const mobileCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDisclosure(null);
  }, [pathname]);

  useEffect(() => {
    if (!disclosure) return;
    const compact = window.matchMedia("(max-width: 1120px), (any-pointer: coarse), (hover: none)");
    const group = desktopNavRef.current?.querySelector<HTMLElement>('[data-open="true"]');
    const close = () => setDisclosure(null);
    function closeOutside(event: Event) {
      if (!group?.contains(event.target as Node)) close();
    }
    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (group?.contains(document.activeElement)) {
        group.querySelector("button")?.focus({ preventScroll: true });
      }
      close();
    }
    document.addEventListener("keydown", onEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    window.addEventListener("popstate", close);
    window.addEventListener("hashchange", close);
    window.addEventListener("pagehide", close);
    compact.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      window.removeEventListener("popstate", close);
      window.removeEventListener("hashchange", close);
      window.removeEventListener("pagehide", close);
      compact.removeEventListener("change", close);
    };
  }, [disclosure]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const mobileToggle = mobileToggleRef.current;
    // Keep an open tablet menu mounted through rotation, even above the laptop breakpoint.
    const compact = window.matchMedia("(max-width: 1120px), (any-pointer: coarse), (hover: none)");
    function dismissOnDesktop() {
      if (!compact.matches) setMobileMenuOpen(false);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => {
      mobileCloseRef.current?.focus();
    });

    function onMenuKeydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !mobilePanelRef.current) {
        return;
      }

      const focusableElements = Array.from(
        mobilePanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      // Some tablet browsers skip links when tabbing. Keep the entire sequence in the panel.
      event.preventDefault();
      const count = focusableElements.length;
      if (!count) return;
      const current = focusableElements.findIndex(element => element === document.activeElement);
      const next = event.shiftKey
        ? (current <= 0 ? count - 1 : current - 1)
        : (current + 1) % count;
      focusableElements[next].focus();
    }

    compact.addEventListener("change", dismissOnDesktop);
    document.addEventListener("keydown", onMenuKeydown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      compact.removeEventListener("change", dismissOnDesktop);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onMenuKeydown);
      mobileToggle?.focus({ preventScroll: true });
    };
  }, [mobileMenuOpen]);

  if (onWalkthrough) {
    return (
      <header className="site-header">
        <PageContainer className="site-nav-row booking-nav">
          <Link href="/" className="site-brand" aria-label="Civant home">
            <Image src={BRAND_LOGO_URL} alt="Civant" width={384} height={139} priority className="site-brand-logo" />
          </Link>
          <Link href="/" className="booking-return">Back to home</Link>
        </PageContainer>
      </header>
    );
  }

  return (
    <header className="site-header">
      <PageContainer className="site-nav-row">
        <Link href="/" className="site-brand" aria-label="Civant home">
          <Image
            src={BRAND_LOGO_URL}
            alt="Civant logo"
            width={384}
            height={139}
            priority
            className="site-brand-logo"
          />
        </Link>

        <nav ref={desktopNavRef} className="site-nav-links site-nav-desktop" aria-label="Primary">
          {PRIMARY_NAV_GROUPS.map((group) => {
            const isActive = group.items.some((item) => isActivePath(pathname, item.href));

            const open = disclosure?.href === group.href;
            const menuId = "nav-" + group.href.slice(1);
            return (
              <div
                key={group.href}
                className="site-nav-group"
                data-open={open}
                onPointerLeave={() => {
                  if (open && !disclosure.pinned) setDisclosure(null);
                }}
                onBlur={event => {
                  if (open && !event.currentTarget.contains(event.relatedTarget)) setDisclosure(null);
                }}
              >
                <Link
                  href={group.href}
                  className={`site-nav-link site-nav-trigger ${isActive ? "is-active" : ""}`.trim()}
                  aria-current={pathname === group.href ? "page" : undefined}
                  onClick={() => setDisclosure(null)}
                  onPointerEnter={event => {
                    // Only the text link previews on hover. The adjacent button
                    // toggles explicitly, including on hybrid pointer devices.
                    if (event.pointerType === "mouse" && !disclosure?.pinned) {
                      setDisclosure({ href: group.href, pinned: false });
                    }
                  }}
                >
                  {group.label}
                </Link>
                <button
                  type="button"
                  className="site-nav-disclosure"
                  aria-expanded={open}
                  aria-label={group.label + " links"}
                  aria-controls={menuId}
                  onClick={() => setDisclosure(open ? null : { href: group.href, pinned: true })}
                >
                  <ChevronDown className="site-nav-chevron" size={16} aria-hidden="true" />
                </button>
                <div id={menuId} className="site-nav-menu" hidden={!open}>
                  {group.items.map((item) => {
                    const childIsActive = isActivePath(pathname, item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`site-nav-menu-link ${childIsActive ? "is-active" : ""}`.trim()}
                        aria-current={childIsActive ? "page" : undefined}
                        onClick={() => setDisclosure(null)}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {DIRECT_NAV_ITEMS.map((item) => {
            const isActive = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`site-nav-link ${isActive ? "is-active" : ""}`.trim()}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href={actionHref} className="btn btn-primary btn-sm site-cta-desktop">
          {actionText}
        </Link>

        <button
          ref={mobileToggleRef}
          type="button"
          className="site-mobile-toggle"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls={mobileMenuOpen ? "site-mobile-menu" : undefined}
          onClick={() => setMobileMenuOpen((value) => !value)}
        >
          <span>Menu</span>
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </PageContainer>

      {mobileMenuOpen ? (
        <div
          className="site-mobile-menu-wrap"
          id="site-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-mobile-menu-title"
        >
          <button
            type="button"
            className="site-mobile-backdrop"
            aria-label="Dismiss navigation"
            tabIndex={-1}
            onClick={() => setMobileMenuOpen(false)}
          />
          <div ref={mobilePanelRef} className="site-mobile-panel">
            <div className="site-mobile-head">
              <span id="site-mobile-menu-title" className="site-mobile-title">Menu</span>
              <button
                ref={mobileCloseRef}
                type="button"
                className="site-mobile-close"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <nav className="site-mobile-nav" aria-label="Mobile primary">
              {PRIMARY_NAV_GROUPS.map((group) => (
                <div key={group.href} className="site-mobile-group">
                  <span className="site-mobile-group-label">{group.label}</span>
                  {group.items.map((item) => {
                    const isActive = isActivePath(pathname, item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`site-mobile-link ${isActive ? "is-active" : ""}`.trim()}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </nav>

            <div className="site-mobile-actions">
              {DIRECT_NAV_ITEMS.map((item) => {
                const isActive = isActivePath(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="btn btn-secondary"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href={actionHref}
                className="btn btn-primary site-mobile-cta"
                onClick={() => setMobileMenuOpen(false)}
              >
                {shortWalkthroughCta} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

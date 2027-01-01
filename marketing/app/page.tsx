import { Recognition } from "../components/site/Recognition";
import { consentKey } from "../lib/consent";
import { walkthroughCta } from "../lib/bookingMode";
import Link from "next/link";
import { Opening } from "./concept/Opening";
import { ArrowRight } from "lucide-react";
import { HomeBidCalculator } from "./pricing/BidCalculator";
import styles from "./concept/Opening.module.css";
import { SchemaScript } from "../components/site/SchemaScript";
import { Section } from "../components/site/Section";
import { CIVANT_DEFINITION } from "../lib/company";
import {
  buildPageMetadata,
  buildSoftwareApplicationSchema,
} from "../lib/seo";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "Win before the tender | Civant",
  description: CIVANT_DEFINITION,
  path: "/",
  image: "/images/social/home.png",
});

export default function HomePage() {
  return (
    <>
      {/* This tiny marker only reserves space. No record is parsed, created
          or used as permission. The consent provider alone decides what to show.
          A missing script leaves the static page and its links in place. */}
      <script
        id="desk-layout"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html:
          `try{if(!localStorage.getItem(${JSON.stringify(consentKey)}))document.currentScript.dataset.fresh="1"}catch{}`
        }}
      />
      <Opening />

      <Section muted className="recognition-band">
        <Recognition />
      </Section>

      <HomeBidCalculator />

      <section className={styles.closing} aria-labelledby="home-closing">
        <div className={styles.wrap}>
          <h2 id="home-closing">Who buys <span>what you sell?</span></h2>
          <p>In 20 minutes, we’ll look up buyers in your market, see who won their contracts and check when they’re likely to buy again.</p>
          <div className={styles.actions}>
            <Link href="/walkthrough/" className={styles.primary}>
              {walkthroughCta} <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href="/pricing/" className={styles.secondary}>
              View pricing <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <SchemaScript data={buildSoftwareApplicationSchema({ includeOffer: false })} />
    </>
  );
}

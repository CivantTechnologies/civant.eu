import { ArrowRight } from "lucide-react";
import Link from "next/link";
import home from "../../app/concept/Opening.module.css";
import { LIVE_MARKETS } from "../../lib/markets";
import { MARKET_COVERAGE_SNAPSHOT } from "../../lib/siteFacts";
import s from "./MarketCoverageLinks.module.css";

type MarketCoverageLinksProps = {
  eyebrow?: string;
  title?: string;
  body?: string;
  compact?: boolean;
};

export function MarketCoverageLinks({
  eyebrow = "Market coverage",
  title = `Live coverage across ${LIVE_MARKETS.length} markets`,
  body = "Choose a country to see what Civant tracks and how your team can use it.",
  compact = false,
}: MarketCoverageLinksProps) {
  return (
    <div className={s.panel} data-compact={compact}>
      <div className={s.intro}>
        {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
        <h2>{title}</h2>
        {body && <p className={s.body}>{body}</p>}
      </div>
      <ul className={s.markets} aria-label="Civant market coverage">
        {LIVE_MARKETS.map(({ slug, country }) => (
          <li key={slug}>
            <Link href={`/markets/${slug}/`}>
              <span className={home.stripes} data-market={slug} aria-hidden="true"><i /><i /><i /></span>
              {country}
            </Link>
          </li>
        ))}
      </ul>
      <div className={s.footer}>
        <Link href="/markets/">View all market coverage <ArrowRight size={17} aria-hidden /></Link>
        <span>Last reviewed <time dateTime={MARKET_COVERAGE_SNAPSHOT.dateIso}>{MARKET_COVERAGE_SNAPSHOT.dateLabel}</time></span>
      </div>
    </div>
  );
}

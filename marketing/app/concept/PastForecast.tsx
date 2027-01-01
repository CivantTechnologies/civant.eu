import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import s from "./PastForecast.module.css";

// This is the dated education report, not a reconstruction from today's app.
// It names the university but doesn't assign it a product or a tender ID.
export function PastForecast() {
  return (
    <aside id="past-forecast" className={s.comparison} aria-labelledby="past-heading">
      <div className={s.heading}>
        <span>Historical case · UK education</span>
        <h3 id="past-heading">A buyer and quarter matched</h3>
      </div>
      <div className={s.body}>
        <ol>
          <li>
            <time dateTime="2026-04-23">23 April 2026</time>
            <p>Civant’s archived report flagged a UK university as a buyer to watch between October and December.</p>
          </li>
          <li>
            <time dateTime="2026-11-25">25 November 2026</time>
            <p>216 days later, the university published a tender for apprenticeship management software.</p>
          </li>
        </ol>
        <p className={s.limit}>The buyer and quarter matched. Civant’s report did not predict this specific tender, and one example cannot establish forecast accuracy.</p>
        <details>
          <summary>Check the sources <ChevronDown size={16} aria-hidden /></summary>
          <div className={s.sources}>
            <p>Our <Link href="/resources/education-procurement-outlook-q4-2026/#uk-forecast-source">Q4 Education Procurement Outlook</Link> listed Birmingham City University among the UK buyers to watch.</p>
            <p>The university published <a href="https://www.find-tender.service.gov.uk/Notice/111392-2026" rel="noopener noreferrer" target="_blank">notice 111392-2026 on Find a Tender <ArrowUpRight size={14} aria-hidden /></a> during that quarter. The <a href="https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages/111392-2026" rel="noopener noreferrer" target="_blank">official notice data</a> records the buyer and publication date.</p>
          </div>
        </details>
      </div>
    </aside>
  );
}

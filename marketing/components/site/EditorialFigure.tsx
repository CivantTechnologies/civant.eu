import Image from "next/image";
import { ARTICLE_SOURCES } from "../../lib/articleSources";
import styles from "./EditorialFigure.module.css";

export function SupplierFigure() {
  return (
    <figure className={styles.figure}>
      <div className={styles.panel}>
        <strong className={styles.label}>Civant Competitors · One supplier</strong>
        {/* The standalone excerpt contains only these two categories. The text below is available at every width. */}
        <Image
          className={styles.categories}
          src="/images/resources/supplier-categories.png"
          width={1056}
          height={396}
          alt=""
          unoptimized
        />
        {/* On small screens the same two rows replace the scaled-down screenshot. */}
        <dl className={styles.values}>
          <div>
            <dt>Construction</dt>
            <dd>16 awards · 11 buyers · €537.8m</dd>
          </div>
          <div>
            <dt>Facilities</dt>
            <dd>2 awards · 2 buyers · €60m</dd>
          </div>
        </dl>
      </div>
      <figcaption>
        Of the two categories shown, construction has more awards. Check the
        individual contracts to see which buyers returned. The amounts shown
        are recorded award values. Actual payments can differ.
      </figcaption>
    </figure>
  );
}

export function BuyingCycleFigure() {
  return (
    <EvidenceChecks title="How to investigate a possible renewal" checks={[
      { source: "Last award", question: "What did the buyer purchase, and when did the contract begin?" },
      { source: "Contract term", question: "When might the contract end, including any extension options?" },
      { source: "Official notices", question: "Has the buyer announced a change, consultation or new tender?" },
    ]} />
  );
}

type Check = { source: string; question: string };

export function EvidenceChecks({ title, checks }: { title: string; checks: Check[] }) {
  return (
    <figure className={styles.figure}>
      <figcaption className={styles.title}>{title}</figcaption>
      <dl className={styles.checks}>
        {checks.map(({ source, question }) => (
          <div className={styles.row} key={source}>
            <dt>{source}</dt>
            <dd>{question}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function ReadinessFigure() {
  return (
    <figure className={styles.figure}>
      <figcaption className={styles.title}>What can you prepare before the tender?</figcaption>
      <ol className={styles.stages}>
        <li><strong>Before publication</strong>Check the last contract, line up partners and gather references.</li>
        <li><strong>When the notice appears</strong>Read the requirements and decide whether to bid.</li>
        <li><strong>Before the deadline</strong>Confirm prices, check the evidence and get approval.</li>
      </ol>
    </figure>
  );
}

export function SignalTimeline() {
  return (
    <figure className={styles.figure}>
      <figcaption className={styles.title}>When might a contract come up again?</figcaption>
      <ol className={styles.timeline}>
        <li>
          <strong>Last award</strong>
          Find the start date, term and extension options. Mark the earliest and latest end dates.
        </li>
        <li>
          <strong>Before expiry</strong>
          Check the buyer’s budget and any market consultation. Do they describe the same work?
        </li>
        <li>
          <strong>Possible next tender</strong>
          Watch for a published notice. The buyer may extend the contract or change its plans.
        </li>
      </ol>
    </figure>
  );
}

export function EnterpriseFigure() {
  return (
    <figure className={styles.figure}>
      <div className={styles.panel}>
        <strong className={styles.label}>Ireland’s business economy · 2023</strong>
        <div className={styles.headline}>Businesses with fewer than 10 people</div>
        <dl className={styles.bars}>
          {[
            { label: "Share of active enterprises", value: 92.6 },
            { label: "Share of people employed", value: 26.9 },
          ].map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {value}%
                <span className={styles.scale} aria-hidden="true">
                  <span style={{ width: `${value}%` }} />
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption>
        Ireland had 401,359 active enterprises in 2023. These figures describe the businesses themselves.
        The CSO data does not measure their share of public contracts.{" "}
        <a href={ARTICLE_SOURCES.csoBusinessIreland2023.href}>CSO, Business in Ireland 2023</a>
      </figcaption>
    </figure>
  );
}

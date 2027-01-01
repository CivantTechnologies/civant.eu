import Image from "next/image";
import { ArticleExpandableVisual } from "./ArticleExpandableVisual";
import styles from "./GuidePlate.module.css";

type Layout = "wheel" | "line" | "fork" | "table" | "inquiry" | "route" | "handoff";
type Plate = {
  title: string;
  section: string;
  layout: Layout;
  steps: [string, string, string?][];
  example?: boolean;
  columns?: [string, string, string];
};

// Keep the evidence in the document. The drawing is a visual aid, never the
// only way to read a label, follow a branch or understand a number.
const plates: Record<string, Plate> = {
  "public-procurement-cycles": {
    section: "The buying cycle", title: "Where does demand first appear?", layout: "wheel",
    steps: [
      ["Planning", "Check public plans and consultations for a need your team can meet."],
      ["Tender and award", "Read the requirements, then look up who won and on what terms."],
      ["Review", "Follow changes to the contract for signs of a possible renewal."],
    ],
  },
  "contract-lifecycle-signals": {
    section: "Reading a contract", title: "Which end date should you use?", layout: "line",
    steps: [
      ["Award", "Find the start date and original term."],
      ["Delivery", "Look for amendments and signed extensions."],
      ["Expiry", "Use the latest confirmed date. An option may go unused."],
    ],
  },
  "renewal-cycles": {
    section: "Renewal planning", title: "Turn a date into a review plan", layout: "route",
    steps: [
      ["Record the term", "Log the award, end date and any options."],
      ["Track changes", "Look for extensions or a change in the buyer’s plans."],
      ["Check fit", "Confirm timing and capacity before assigning a bid team."],
    ],
  },
  "framework-competition": {
    section: "Framework access", title: "Are you on the right lot?", layout: "fork",
    steps: [
      ["Yes", "Check the call-off rules. Which suppliers can compete for this purchase?"],
      ["No", "Check whether the lot can reopen. If it is closed, track the next competition."],
    ],
  },
  "incumbent-advantage": {
    section: "A change of supplier", title: "What would convince the buyer?", layout: "table", example: true,
    columns: ["Position", "Evidence to check", "Next step"],
    steps: [
      ["Incumbent", "Service history", "Show delivery results."],
      ["Late challenger", "Capacity to switch", "Check the timetable."],
      ["Early challenger", "Time for a trial", "Test the handover."],
    ],
  },
  "single-bidder-competition": {
    section: "Reading an award notice", title: "One bid. What might explain it?", layout: "inquiry",
    steps: [
      ["Eligibility", "Which suppliers could meet the requirements?"],
      ["Lot size", "Could a smaller business deliver the whole lot?"],
      ["Timing", "How long did bidders have to respond?"],
    ],
  },
  "confidence-scoring": {
    section: "Opportunity review", title: "Which bid deserves your time?", layout: "handoff", example: true,
    steps: [
      ["Fit and timing are clear", "Prepare the bid."],
      ["A renewal is unconfirmed", "Verify the date."],
      ["Delivery risk is too high", "Pass on the bid."],
    ],
  },
  "reactive-bidding-cost": {
    section: "Bid capacity", title: "When does the team check fit?", layout: "line", example: true,
    steps: [
      ["Buyer plans", "Check fit while there is still time to prepare."],
      ["Tender notice", "Screen the requirements before assigning writers."],
      ["Drafting", "A late decision can cost hours of work."],
    ],
  },
  "procurement-intelligence-smes": {
    section: "Small team strategy", title: "Which route is open to you?", layout: "fork", example: true,
    steps: [
      ["Open lot", "Check the terms against your delivery capacity."],
      ["Partner bid", "Agree who covers each requirement."],
      ["Closed framework", "Track the next opening or renewal."],
    ],
  },
  "intelligence-function": {
    section: "Team routine", title: "Who acts on each signal?", layout: "wheel",
    steps: [
      ["Gather evidence", "Watch notices, awards and possible renewals."],
      ["Assign an owner", "Check fit and agree who will follow up."],
      ["Review the outcome", "Identify which signals helped the team act earlier."],
    ],
  },
};

export function GuidePlate({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const id = src.split("/").pop()?.replace(/^guide-|\.svg$/g, "") ?? "";
  const plate = plates[id];
  if (!plate) throw new Error("Missing editorial figure for " + id);
  const { section, title, layout, steps, example, columns } = plate;
  return (
    <ArticleExpandableVisual title={title} caption={caption}>
      <div className={styles.plate} data-form={layout}>
        <div className={styles.heading}>
          <div className={styles.legend}>{section}{example && <span>Example</span>}</div>
          <strong className={styles.title}>{title}</strong>
        </div>
        <div className={styles.art}>
          <Image unoptimized width={240} height={200} src={src} alt={alt} />
        </div>
        {columns ? (
          <table className={styles.compare}>
            <thead><tr>{columns.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody>{steps.map(([name, evidence, next]) =>
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{evidence}</td>
                <td>{next}</td>
              </tr>
            )}</tbody>
          </table>
        ) : (
          <ol className={styles.steps} role="list">
            {steps.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}
          </ol>
        )}
      </div>
    </ArticleExpandableVisual>
  );
}

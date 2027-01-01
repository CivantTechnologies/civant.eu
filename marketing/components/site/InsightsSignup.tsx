import { ReportEmail } from "./ReportEmail";

export function InsightsSignup({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={`insights-signup ${compact ? "insights-signup-compact" : ""}`}>
      <div className="insights-signup-copy">
        <p className="eyebrow">Sector reports</p>
        <h2 className="headline-lg">Questions about our research?</h2>
        <p>
          Email us about a sector or market that matters to your team.
          Your enquiry won’t sign you up for updates.
        </p>
      </div>
      <ReportEmail subject="Civant sector report enquiry" />
    </aside>
  );
}

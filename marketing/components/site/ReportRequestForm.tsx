import { ReportEmail } from "./ReportEmail";

export function ReportRequestForm() {
  return (
    <div className="contact-live-form-wrap report-request-form-wrap">
      <div className="card contact-live-form-card contact-live-form-grid">
        <h2 className="headline-lg">Suggest a topic by email</h2>
        <p className="card-body">
          Include your sector, the market you’re interested in and the question
          you’d like the report to answer.
        </p>
        <ReportEmail subject="Sector report suggestion" />
      </div>
    </div>
  );
}

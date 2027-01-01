import { ReportEmail } from "./ReportEmail";

export function ReportLeadCapture({ reportTitle }: { reportTitle: string }) {
  return (
    <div className="contact-live-form-grid">
      <h2 className="headline-lg">Request an archive copy</h2>
      <p className="card-body">
        Email us to request a copy of <strong>{reportTitle}</strong>.
        The link includes the title in the subject line.
      </p>
      <ReportEmail subject={`Archive copy request: ${reportTitle}`} />
    </div>
  );
}

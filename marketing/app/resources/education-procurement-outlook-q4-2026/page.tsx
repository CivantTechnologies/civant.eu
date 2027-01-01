import {
  getReportLandingMetadata,
  ReportLandingPage,
} from "../../../components/site/ReportLandingPage";

export const dynamic = "force-static";

export const metadata = getReportLandingMetadata(
  "education-procurement-outlook-q4-2026",
);

export default function EducationProcurementOutlookPage() {
  return (
    <ReportLandingPage reportSlug="education-procurement-outlook-q4-2026" />
  );
}

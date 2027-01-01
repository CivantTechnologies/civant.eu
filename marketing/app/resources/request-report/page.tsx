import Link from "next/link";
import { ReportRequestForm } from "../../../components/site/ReportRequestForm";
import { SchemaScript } from "../../../components/site/SchemaScript";
import { Section } from "../../../components/site/Section";
import { buildBreadcrumbSchema, buildPageMetadata } from "../../../lib/seo";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "Request a sector report",
  description:
    "Email Civant to suggest a sector, country or public procurement question for research.",
  path: "/resources/request-report",
  index: false,
});

const pageSchema = buildBreadcrumbSchema([
  { name: "Home", item: "https://civant.eu" },
  { name: "Resources", item: "https://civant.eu/resources" },
  { name: "Forecast Reports", item: "https://civant.eu/resources/reports" },
  {
    name: "Request a Sector Report",
    item: "https://civant.eu/resources/request-report",
  },
]);

export default function RequestReportPage() {
  return (
    <>
      <Section className="hero-block hero-section hero-compact">
        <p className="eyebrow">Forecast reports</p>
        <h1 className="headline-xl">Request a sector report</h1>
        <p className="text-lead">
          Which sector or country would you like us to cover? Tell us what your team needs to know. We’ll consider your suggestion when we plan our research.
        </p>
        <div className="button-row">
          <Link href="/resources/reports" className="btn btn-secondary">
            View Q4 2026 reports
          </Link>
        </div>
      </Section>

      <Section muted>
        <ReportRequestForm />
      </Section>

      <SchemaScript data={pageSchema} />
    </>
  );
}

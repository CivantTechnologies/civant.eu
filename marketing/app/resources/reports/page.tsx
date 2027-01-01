import { walkthroughCta } from "../../../lib/bookingMode";
import { SectorImage } from "../../../components/site/SectorImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InsightsSignup } from "../../../components/site/InsightsSignup";
import { SchemaScript } from "../../../components/site/SchemaScript";
import { Section } from "../../../components/site/Section";
import { reportPhoto } from "../../../lib/sectorPhotography";
import { getAllReports } from "../../../lib/reportDownloads";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildPageMetadata,
} from "../../../lib/seo";

export const dynamic = "force-static";

const reports = getAllReports().map((report) => ({ ...report, photo: reportPhoto(report) }));

export const metadata = buildPageMetadata({
  title: "Forecast Reports",
  description:
    "Explore the Q4 2026 education forecast and the healthcare and public construction planning guides from 23 April 2026.",
  path: "/resources/reports",
});

const pageSchema = [
  buildCollectionPageSchema({
    name: "Forecast Reports",
    description:
      "Explore the Q4 2026 education forecast and the healthcare and public construction planning guides from 23 April 2026.",
    path: "/resources/reports",
    items: reports.map((report) => ({
      name: report.title,
      path: report.landingPath,
      description: report.metaDescription,
    })),
  }),
  buildBreadcrumbSchema([
    { name: "Home", item: "https://civant.eu" },
    { name: "Resources", item: "https://civant.eu/resources" },
    { name: "Forecast Reports", item: "https://civant.eu/resources/reports" },
  ]),
];

export default function ReportsPage() {
  return (
    <>
      <Section className="hero-block hero-section hero-compact hero-reports" muted>
        <p className="eyebrow">Sector reports</p>
        <h1 className="headline-xl">Q4 2026 sector reports</h1>
        <p className="text-lead">
          Revisit the education forecast and two planning guides for healthcare and public construction. The collection is based on information available on 23 April 2026. The education report includes a later follow-up.
        </p>
        <nav className="report-shortcuts" aria-label="View a sector report">
          {reports.map(report => (
            <Link key={report.slug} href={report.landingPath}>
              {report.photo.label} <ArrowRight size={17} aria-hidden />
            </Link>
          ))}
        </nav>
      </Section>

      <Section className="reading-band resources-page">
        <div className="market-link-panel market-link-panel-compact report-hub-intro">
          <p className="headline-lg">Choose your sector</p>
        </div>

        <div className="card-grid report-hub-grid">
          {reports.map((report) => (
            <article
              key={report.slug}
              className="card resource-card module-card report-hub-card"
            >
              <SectorImage
                src={report.photo.src}
                style={{ objectPosition: report.photo.position }}
                width={480}
                height={250}
                sizes="(max-width: 760px) 100vw, 33vw"
                alt=""
              />
              <p className="module-label">{report.eyebrow}</p>
              <h2 className="card-title">{report.title}</h2>
              <p className="card-body">{report.subtitle}</p>
              <p className="comparison-line">Archive · {report.snapshotDate}</p>
              <Link href={report.landingPath} className="card-link-cta">
                View {report.photo.label.toLowerCase()} overview
              </Link>
            </article>
          ))}
        </div>

        <div className="button-row resources-cta-row">
          <Link href="/resources/request-report" className="btn btn-secondary">
            Request a sector report
          </Link>
          <Link href="/walkthrough/" className="btn btn-primary">
            {walkthroughCta}
          </Link>
          <Link href="/pricing/" className="btn btn-secondary">
            View pricing
          </Link>
        </div>
      </Section>

      <Section muted id="forecast-updates">
        <InsightsSignup />
      </Section>

      <SchemaScript data={pageSchema} />
    </>
  );
}

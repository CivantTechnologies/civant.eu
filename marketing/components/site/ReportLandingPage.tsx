import { SectorImage } from "./SectorImage";
import { reportPhoto } from "../../lib/sectorPhotography";
import { ReportLeadCapture } from "./ReportLeadCapture";
import { SchemaScript } from "./SchemaScript";
import { Section } from "./Section";
import { getReportBySlug } from "../../lib/reportDownloads";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "../../lib/seo";

type ReportLandingPageProps = {
  reportSlug: string;
};

export function getReportLandingMetadata(reportSlug: string) {
  const report = getReportBySlug(reportSlug);

  if (!report) {
    throw new Error(`Missing report configuration for ${reportSlug}.`);
  }

  return buildPageMetadata({
    title: report.metaTitle,
    description: report.metaDescription,
    path: report.landingPath,
  });
}

export function ReportLandingPage({ reportSlug }: ReportLandingPageProps) {
  const report = getReportBySlug(reportSlug);

  if (!report) {
    throw new Error(`Missing report configuration for ${reportSlug}.`);
  }

  // Show the archived buyer sentence directly so the historical claim can
  // be checked without completing a report request.
  const educationExcerpt = report.slug === "education-procurement-outlook-q4-2026"
    ? report.sections.flatMap(section => section.body)
      .flatMap(paragraph => paragraph.split(/(?<=\.)\s+/))
      .find(sentence => sentence.includes("Birmingham City University"))
    : undefined;

  const photo = reportPhoto(report);
  const pageSchema = [
    ...buildArticleSchema({
      title: report.title,
      description: report.metaDescription,
      path: report.landingPath,
      datePublished: report.datePublished,
      dateModified: "2026-12-31T00:00:00+00:00",
    }),
    buildBreadcrumbSchema([
      { name: "Home", item: "https://civant.eu" },
      { name: "Resources", item: "https://civant.eu/resources" },
      { name: "Forecast Reports", item: "https://civant.eu/resources/reports" },
      { name: report.title, item: `https://civant.eu${report.landingPath}` },
    ]),
  ];

  return (
    <>
      <Section className="hero-gate report-gate-page" muted>
        <div className="report-gate-shell">
          <article className="report-gate-copy">
            <p className="eyebrow">{report.eyebrow}</p>
            <p className="comparison-line">Archive · {report.snapshotDate}</p>
            <h1 className="headline-xl">{report.title}</h1>
            <a href="#report-access" className="report-access-link">Request a copy <span aria-hidden="true">↓</span></a>
            <p className="text-lead report-gate-subtitle">{report.subtitle}</p>
            <p className="card-body report-gate-summary">{report.landingIntro}</p>

            <figure className="report-scene">
              <SectorImage
                src={photo.src}
                width={960}
                height={400}
                sizes="(max-width: 900px) 100vw, 42vw"
                style={{ objectPosition: photo.position }}
                alt={photo.alt}
              />
              {photo.source && (
                <figcaption>
                  Illustrative photo by <a href={photo.source}>{photo.credit} on Unsplash</a>
                </figcaption>
              )}
            </figure>

            {educationExcerpt && (
              <figure className="outlook-plot">
                <figcaption>Where were the 41 education forecasts?</figcaption>
                <dl>
                  {([["Italy", 25], ["France", 8], ["UK", 7], ["Ireland", 1]] as const).map(([country, count]) => (
                    <div key={country}>
                      <dt>{country}</dt>
                      <dd>
                        <span aria-hidden="true"><i style={{ width: `${100 * count / 41}%` }} /></span>
                        <b>{count}</b>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p>Civant forecast archive, 23 April 2026. Each bar shows a share of the 41 forecasts rated high confidence. The counts cover predictions only.</p>
              </figure>
            )}

            {educationExcerpt && (
              <div id="uk-forecast-source" className="report-gate-list-wrap" style={{ scrollMarginTop: "8rem" }}>
                <p className="module-label">UK forecast excerpt · {report.snapshotDate}</p>
                <blockquote className="card-body" style={{ margin: 0 }}>“{educationExcerpt}”</blockquote>
              </div>
            )}

            <div className="report-gate-list-wrap">
              <p className="module-label">Inside the report</p>
              <div className="report-gate-list">
                {report.reportIncludes.map((item) => (
                  <div key={item} className="report-gate-list-item">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </article>

          <div className="report-gate-panel" id="report-access" tabIndex={-1}>
            <ReportLeadCapture reportTitle={report.title} />
          </div>
        </div>
      </Section>

      <Section className="reading-band report-notes">
        <div className="report-support-strip">
          {report.supportItems.map((item) => (
            <div key={item} className="report-support-item">
              {item}
            </div>
          ))}
        </div>
      </Section>

      <SchemaScript data={pageSchema} />
    </>
  );
}

import Link from "next/link";
import styles from "./Executive.module.css";
import { EmailEnquiry } from "../../components/site/EmailEnquiry";
import { Section } from "../../components/site/Section";
import { SchemaScript } from "../../components/site/SchemaScript";
import { EXECUTIVE_EMAIL, CIVANT_LEGAL_NAME } from "../../lib/brand";
import {
  CIVANT_OFFICE_ADDRESS_LINES,
  CIVANT_OFFICE_MAP_LINKS,
  founder,
} from "../../lib/company";
import { buildContactPointSchema, buildPageMetadata } from "../../lib/seo";


export const metadata = buildPageMetadata({
  title: "Contact Civant | Procurement Intelligence",
  description:
    "Ask a Civant platform question, discuss a custom rollout, or contact the company about partnerships, research, funding, or investment.",
  path: "/contact",
});

const contactSchema = buildContactPointSchema();

export default function ContactPage() {
  return (
    <>
      <EmailEnquiry />

      <Section muted className="reading-band">
        <div className={styles.office} id="executive-enquiries" tabIndex={-1}>
          <div className={styles.enquiries}>
            <h2>Executive enquiries</h2>
            <p>For partnerships, company information or a question for our founder, email Dorian, Civant’s AI executive assistant.</p>
            <a className={styles.address} href={`mailto:${EXECUTIVE_EMAIL}`}
              aria-label={`${EXECUTIVE_EMAIL}, Dorian, Civant’s AI executive assistant`}>
              {EXECUTIVE_EMAIL}
            </a>
          </div>
          <div className={styles.founder}>
            <h3>{founder.name}</h3>
            <p>Founder &amp; CEO, Civant</p>
            <div className={styles.profiles}>
              <Link href={founder.profilePath}>Read David’s profile</Link>
              <a href={founder.profileHref} target="_blank" rel="noopener noreferrer">David on LinkedIn</a>
            </div>
          </div>
        </div>
      </Section>

      <Section muted id="office" className="reading-band">
        <p className="eyebrow">Find us</p>
        <h2 className="headline-lg">Dundalk office</h2>
        <address className="contact-office-address">
          <strong>{CIVANT_LEGAL_NAME}</strong>
          {CIVANT_OFFICE_ADDRESS_LINES.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        <nav
          className="contact-office-directions"
          aria-label="Directions to our Dundalk office"
        >
          <h3 className="card-title">Get directions</h3>
          <p className="card-body">Choose your navigation app.</p>
          <div className="button-row">
            {CIVANT_OFFICE_MAP_LINKS.map((map) => (
              <a
                key={map.name}
                href={map.href}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get directions to our Dundalk office with ${map.name}`}
              >
                {map.name}
              </a>
            ))}
          </div>
        </nav>
      </Section>
      <SchemaScript data={contactSchema} />
    </>
  );
}

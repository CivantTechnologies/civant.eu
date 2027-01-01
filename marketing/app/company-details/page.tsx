import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "../../components/site/PageContainer";
import { CIVANT_COMPANY_NUMBER, CIVANT_LEGAL_NAME } from "../../lib/brand";
import { buildPageMetadata } from "../../lib/seo";
import s from "./CompanyDetails.module.css";

export const metadata = buildPageMetadata({
  title: "Company details",
  description: "Company registration and registered office details for Civant Technologies Limited in Ireland.",
  path: "/company-details",
});

export default function CompanyDetailsPage() {
  // Confine the address to this server-rendered page. The Contact page uses the working office.
  const registeredOffice = process.env.CIVANT_REGISTERED_OFFICE?.split("|");
  if (!registeredOffice?.length) throw new Error("Provide CIVANT_REGISTERED_OFFICE for the Company details page.");

  return (
    <PageContainer className={s.page}>
      <h1>Company details</h1>
      <div className={s.columns}>
        <section>
          <h2>Company registration</h2>
          <dl>
            <div><dt>Legal name</dt><dd>{CIVANT_LEGAL_NAME}</dd></div>
            <div><dt>Company type</dt><dd>Private company limited by shares</dd></div>
            <div><dt>Registered in</dt><dd>Ireland</dd></div>
            <div><dt>Company number</dt><dd>{CIVANT_COMPANY_NUMBER}</dd></div>
            <div><dt>Incorporated</dt><dd><time dateTime="2026-02-13">13 February 2026</time></dd></div>
          </dl>
        </section>
        <section>
          <h2>Registered office</h2>
          <address>
            <strong>{CIVANT_LEGAL_NAME}</strong>
            {registeredOffice.map(line => <span key={line}>{line}</span>)}
          </address>
          <p>Our team is based in Dundalk.</p>
          <Link href="/contact/#office">Dundalk office and directions <ArrowRight size={17} aria-hidden /></Link>
        </section>
      </div>
    </PageContainer>
  );
}

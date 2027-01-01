import { JanuaryFrame } from "../../../components/site/SiteFrame";
import Link from "next/link";
import { notFound } from "next/navigation";
import { januaryStatus } from "../../../lib/campaign";
import { TermsOfferLink } from "./TermsOfferLink";
import { publicJanuaryTermsVersion } from "../../../lib/januaryTerms";
import { januaryDocument } from "../../../lib/januaryTermsDocument";
import { ArrowLeft } from "lucide-react";
import { buildPageMetadata } from "../../../lib/seo";
import { PrintButton } from "./PrintButton";
import styles from "./Terms.module.css";

export const metadata = buildPageMetadata({
  title: "January Head Start 2027 promotion terms | Civant",
  description: "Eligibility, dates, founder sessions, billing and cancellation for the January Head Start business offer.",
  path: "/legal/january-head-start-2027",
  index: false,
});

export default function JanuaryHeadStartTerms() {
  const current = publicJanuaryTermsVersion;
  const document = januaryDocument(current);
  if (!document) notFound();
  const { sections } = document;
  const open = document.version === current && januaryStatus() === "open";
  const contents = (
    <ol>
      {sections.map(({ id, title }) => (
        <li key={id}><a href={`#${id}`}>{title}</a></li>
      ))}
    </ol>
  );

  return (
    <JanuaryFrame openAtRender={open} buildYear={new Date().getUTCFullYear()}>
      <article className={styles.page}>
        <div className={styles.tools}>
          <Link href="/january-head-start"><ArrowLeft size={17} aria-hidden="true" /> Back to the offer</Link>
          <PrintButton />
        </div>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>January Head Start 2027</p>
          <h1>Promotion terms</h1>
          <p className={styles.version}>
            Version dated <time dateTime={document.date}>{document.label}</time>
            {document.version !== current && " · Archived edition"}
          </p>
          <p className={styles.summary}>
            <strong>€699 excluding VAT</strong> covers a month of Summit and three sessions with Civant’s founder.
            Only Summit renews automatically at €699/month excluding VAT. <a href="#billing">How to cancel</a>
          </p>
        </header>
        <div className={styles.columns}>
          <nav className={styles.contents} aria-label="Promotion terms sections">
            <div className={styles.desktopContents}><p>On this page</p>{contents}</div>
            <details className={styles.mobileContents}><summary>Jump to a section</summary>{contents}</details>
          </nav>
          <div className={styles.clauses}>
            {sections.map(({ id, title, paragraphs }, index) => (
              <section id={id} key={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
                <h2 id={`${id}-title`}><span>{index + 1}.</span> {title}</h2>
                {paragraphs.map(({ parts, example }, n) => (
                  <p key={n} className={example ? styles.example : undefined}>
                    {parts.map((part, i) => {
                      if (typeof part === "string") return part;
                      if ("strong" in part) return <strong key={i}>{part.strong}</strong>;
                      return part.href.startsWith("/")
                        ? <Link key={i} href={part.href}>{part.text}</Link>
                        : <a key={i} href={part.href}>{part.text}</a>;
                    })}
                  </p>
                ))}
              </section>
            ))}
            <div className={styles.back}>
              <TermsOfferLink openAtRender={open} />
            </div>
          </div>
        </div>
      </article>
    </JanuaryFrame>
  );
}

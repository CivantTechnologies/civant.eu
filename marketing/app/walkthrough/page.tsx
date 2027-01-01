import { EmailEnquiry } from "../../components/site/EmailEnquiry";
import Link from "next/link";
import { Check } from "lucide-react";
import { buildPageMetadata } from "../../lib/seo";
import s from "./Walkthrough.module.css";

export const metadata = buildPageMetadata({
  title: "Request a walkthrough",
  description: "Bring one product and one market. In 20 minutes, see how to find public buyers, check past contract awards and spot potential renewals in Civant.",
  path: "/walkthrough",
});

export default function WalkthroughPage() {
  return (
    <section className={s.page} aria-labelledby="walkthrough-title">
      <div className={s.photo} aria-hidden="true">
        <picture>
          <source media="(max-width: 720px)" srcSet="/concept/scenes/walkthrough-small.webp" />
          {/* Optimised offline. The managed transform service is disabled. */}
          <img src="/concept/scenes/walkthrough-wide.webp" alt="" fetchPriority="high" />
        </picture>
      </div>
      <div className={s.wrap}>
        <div className={s.intro}>
          <div className={s.title}>
            <div className={s.kicker}>Request a walkthrough</div>
            <h1 id="walkthrough-title">See Civant in&nbsp;your market.</h1>
          </div>
          <div className={s.agenda}>
            <p>Bring one product and one market.</p>
            <ul aria-label="What we’ll explore together">
              <li><Check aria-hidden size={19} />Who buys what you sell?</li>
              <li><Check aria-hidden size={19} />Who won those contracts?</li>
              <li><Check aria-hidden size={19} />When are they likely to tender again?</li>
            </ul>
          </div>
        </div>
        <div className={s.manual}>
          <EmailEnquiry walkthrough />
        </div>
        <div className={s.evidence}>
          <Link href="/contact/">Have a different question? <b>Contact Civant</b></Link>
        </div>
      </div>
    </section>
  );
}

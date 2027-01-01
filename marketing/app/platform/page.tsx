import { walkthroughCta } from "../../lib/bookingMode";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SchemaScript } from "../../components/site/SchemaScript";
import { buildPageMetadata, buildSoftwareApplicationSchema } from "../../lib/seo";
import { ProductTour } from "./ProductTour";
import s from "./Platform.module.css";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "Civant Platform | Public procurement forecasting",
  description: "Explore how sales and bid teams use Civant to spot potential renewals, research buyers, track competitors and prepare for tenders.",
  path: "/platform",
  image: "/images/social/platform.png",
});

export default function PlatformPage() {
  return (
    <>
      <SchemaScript data={buildSoftwareApplicationSchema()} />
      <section className={s.hero} aria-labelledby="platform-heading">
        <div className={s.wrap}>
          <div className={s.intro}>
            <div>
              <div className={s.kicker}>Civant platform</div>
              <h1 id="platform-heading">From forecast to bid decision.</h1>
              <p className={s.lead}>See how past awards can help you decide whether to prepare for a tender.</p>
            </div>
            <div className={s.actions}>
              <Link className={s.primary} href="/walkthrough/">
                {walkthroughCta} <ArrowRight size={18} aria-hidden />
              </Link>
              <Link className={s.secondary} href="/pricing/">Compare plans <ArrowRight size={17} aria-hidden /></Link>
            </div>
          </div>
          <ProductTour />
        </div>
      </section>
      <section className={s.close} aria-labelledby="close-heading">
        <div className={s.wrap}>
          <div>
            <h2 id="close-heading">Which buyers should you watch?</h2>
            <p>Bring your product and market. We’ll show you how to find buyers, compare past awards and spot potential renewals.</p>
          </div>
          <div className={s.endLinks}>
            <Link className={s.primary} href="/walkthrough/">
              {walkthroughCta} <ArrowRight size={18} aria-hidden />
            </Link>
            <Link className={s.secondary} href="/pricing/">Compare plans <ArrowRight size={17} aria-hidden /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

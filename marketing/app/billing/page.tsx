import { buildPageMetadata } from "../../lib/seo";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import s from "./Billing.module.css";

export const metadata = {
  ...buildPageMetadata({
    title: "Billing | Civant",
    description: "Find your subscription in your Civant workspace or ask the team a billing question.",
    path: "/billing",
    index: false,
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-static";

export default function BillingPage() {
  return (
    <section className={s.billing} aria-labelledby="billing-title">
      <div className={s.wrap}>
        <div className={s.intro}>
          <div className={s.kicker}>Account &amp; billing</div>
          <h1 id="billing-title">Manage your <span>subscription.</span></h1>
          <p>Sign in to your Civant workspace to check your plan, invoices and renewal date.</p>
          <a className={s.open} href="https://app.civant.eu/" rel="noreferrer">Open Civant <ArrowUpRight size={19} aria-hidden /></a>
        </div>
        <div className={s.help}>
          <h2>Can’t sign in?</h2>
          <p>Email hello@civant.eu with the name of your workspace. Never share passwords or verification codes.</p>
          <a href="mailto:hello@civant.eu?subject=Civant%20sign-in%20help">Email us for sign-in help <ArrowUpRight size={18} aria-hidden /></a>
          <h2 className={s.payment}>Need help with a payment?</h2>
          <p>Tell us which company the invoice is for. Leave out card numbers and bank details.</p>
          <a href="mailto:hello@civant.eu?subject=Civant%20billing%20enquiry">Email billing support <ArrowUpRight size={18} aria-hidden /></a>
          <div className={s.plans}>
            <h2>Choosing a plan?</h2>
            <p>Compare seats, saved alerts and annual savings.</p>
            <Link href="/pricing">Compare plans <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <Link className={s.terms} href="/legal/terms">Subscription terms</Link>
        </div>
      </div>
    </section>
  );
}

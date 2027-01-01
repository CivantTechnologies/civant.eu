"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, Plus } from "lucide-react";
import { PRICING_FAQS } from "../../lib/pricing";
import { BidCalculator, BillingSwitch, useBidComparison, type BillingProps } from "./BidCalculator";
import { euro, standardPlans } from "./cost";
import type { PlanKey } from "./cost";
import s from "./Pricing.module.css";

const positioning = {
  vanguard: {
    benefit: "Build your pipeline.",
    audience: "For one person managing public-sector sales.",
  },
  summit: {
    benefit: "Manage opportunities as a team.",
    audience: "For sales and bid teams sharing research and tracking tenders.",
  },
  custom: {
    benefit: "Coordinate across your organisation.",
    audience: "For larger organisations with specific billing and training needs.",
  },
};

function Plans({ billing, setBilling, comparePlan }: BillingProps & {
  comparePlan: (key: PlanKey) => void;
}) {
  const annual = billing === "annual";
  const [expanded, setExpanded] = useState<string[]>([]);
  return (
    <section className={s.overview} id="plans" aria-labelledby="plans-heading">
      <div className={s.wrap}>
        <div className={s.intro}>
          <div>
            <div className={s.kicker}>Plans &amp; pricing</div>
            <h1 id="plans-heading">Eight markets. <span>One subscription.</span></h1>
            <p>Every plan includes buyer history, contract awards and renewal forecasts.</p>
            <Link className={s.introBooking} href="/walkthrough/">
              Request a walkthrough <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <div className={s.billing}>
            <BillingSwitch billing={billing} setBilling={setBilling} />
            <small>Save up to €1,200 a year with annual billing.</small>
          </div>
        </div>
        <noscript><p>Annual billing is {euro(standardPlans.vanguard.annual)} for Vanguard or {euro(standardPlans.summit.annual)} for Summit, paid upfront excluding VAT. For help choosing, email <a href="mailto:hello@civant.eu">hello@civant.eu</a>.</p></noscript>
        <div className={s.plans}>
          {(["vanguard", "summit", "custom"] as const).map(key => {
            const plan = key === "custom" ? null : standardPlans[key];
            const name = plan?.name ?? "Custom";
            const open = expanded.includes(key);
            const features = plan ? [
              plan.seats === 1 ? "1 seat" : "3 seats, €99/month per extra seat",
              plan.alerts + " saved alerts",
              plan.competitors + " competitors tracked",
              plan.briefs + " intelligence briefs per day",
              ...(key === "summit" ? ["Priority email support"] : []),
            ] : ["Unlimited seats", "Unlimited alerts and competitors", "Dedicated onboarding and training", "Tailored billing and support"];
            return (
              <article className={s.plan} key={key} data-plan={key} aria-label={name}>
                <h2>{name}</h2>
                <p className={s.mobileLine}>{plan ? plan.seats + (plan.seats === 1 ? " seat" : " seats") : "Unlimited seats"}</p>
                <p className={s.forWhom}>
                  <strong>{positioning[key].benefit}</strong>
                  <span>{positioning[key].audience}</span>
                </p>
                <div className={s.fee}>
                  {plan ? <><strong>{euro(annual ? plan.annual / 12 : plan.monthly)}</strong> / month excl. VAT</> : <strong>Let’s talk</strong>}
                </div>
                <p className={s.cycle} data-annual={annual}>{plan ? annual ?
                  <>Billed {euro(plan.annual)}/year · <b>Save {euro(plan.monthly * 12 - plan.annual)}</b></> :
                  "Billed monthly" : "Tailored annual contract"}</p>
                <Link className={s.button}
                  href={key === "custom" ? "/contact?plan=custom#contact-form" : `/contact?plan=${key}&billing=${billing}#contact-form`}
                  onClick={() => { if (key !== "custom") comparePlan(key); }}>
                  Discuss {name} <ArrowRight size={18} aria-hidden />
                </Link>
                <button className={s.expand} type="button" aria-expanded={open} aria-controls={"details-" + key}
                  aria-label={(open ? "Hide " : "Show ") + name + " details"}
                  onClick={() => setExpanded(current => open ? current.filter(item => item !== key) : [...current, key])}>
                  Details <ChevronDown size={16} aria-hidden />
                </button>
                <ul id={"details-" + key}>
                  <li className={s.mobileAudience}>{positioning[key].audience}</li>
                  {features.map(text => <li key={text}><Check aria-hidden size={17} strokeWidth={2.5}/>{text}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
        <aside className={s.walkthrough} aria-labelledby="plans-walkthrough">
          <div>
            <h2 id="plans-walkthrough">Want to see Civant in your market?</h2>
            <p>Bring one product and one market. We’ll look at buyers, past awards and signs of future demand.</p>
          </div>
          <Link className={s.button} href="/walkthrough/">Request a walkthrough <ArrowRight size={18} aria-hidden /></Link>
        </aside>
        <div className={s.sub}>
          <div>
            <p>Intelligence briefs are AI-generated summaries to help you assess a tender and prepare your bid. The daily brief allowance is called AI Credits in the subscription terms.</p>
            <span>Prices exclude VAT. Enquiries do not start a subscription. <Link href="/legal/terms/">Subscription terms</Link> · <Link href="/billing">Billing help</Link></span>
          </div>
          <a href="#roi-calculator">What does one bid cost you? <ArrowDown size={16} aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}

export default function PricingPageClient() {
  const model = useBidComparison();
  const { billing } = model.comparison;
  return (
    <div className={s.page}>
      <Plans billing={billing} setBilling={period => model.update({ billing: period })}
        comparePlan={plan => model.update({ plan })} />
      <BidCalculator {...model} />
      <section className={s.faq}>
        <div className={s.wrap}>
          <div>
            <h2>Questions about pricing?</h2>
            <Link href="/walkthrough/">Request a walkthrough <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <div>
            {PRICING_FAQS.map(item => (
              <details key={item.q}>
                <summary>{item.q}<Plus size={18} aria-hidden/></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

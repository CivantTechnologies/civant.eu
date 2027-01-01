"use client";

import { Suspense, useEffect, useState } from "react";
import { ArrowRight, Clock3, Globe2, Mail } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { contactIntent, topics, type Intent, type Search } from "../../lib/contactIntent";
import s from "./Contact.module.css";

const inbox = "hello@civant.eu";

type Selection = { intent: Intent; suggestion?: Intent };

// Keep the server-rendered heading, guidance and email action mounted. Only
// the optional URL reader suspends during static export and hydration.
export function EmailEnquiry({ walkthrough = false }: { walkthrough?: boolean }) {
  const [{ intent, suggestion }, setSelection] = useState<Selection>(() =>
    getSelection(null, walkthrough)
  );
  return (
    <>
      <Suspense fallback={null}>
        <EnquiryQuery walkthrough={walkthrough} onChange={setSelection} />
      </Suspense>
      <Enquiry key={[intent.href, intent.selection, suggestion?.forecast].join("|")}
        intent={intent} embedded={walkthrough} suggestion={suggestion} />
    </>
  );
}

function EnquiryQuery({ walkthrough, onChange }: {
  walkthrough: boolean;
  onChange: (selection: Selection) => void;
}) {
  const params = useSearchParams();
  useEffect(() => {
    onChange(getSelection(params, walkthrough));
  }, [params, walkthrough, onChange]);
  return null;
}

function getSelection(params: Pick<URLSearchParams, "getAll"> | null, walkthrough: boolean): Selection {
  const query: Search = {};
  for (const key of ["topic", "plan", "billing", "market", "example", "role", "suggest"]) {
    const values = params?.getAll(key);
    if (values?.length === 1) query[key] = values[0];
  }
  if (walkthrough) query.topic = "walkthrough";
  const intent = contactIntent(query);
  const hint = walkthrough && !intent.market && !intent.forecast
    ? contactIntent({ ...query, example: query.suggest })
    : undefined;
  return { intent, suggestion: hint?.forecast ? hint : undefined };
}

function Enquiry({ intent, embedded, suggestion }: {
  intent: Intent;
  embedded: boolean;
  suggestion?: Intent;
}) {
  const [include, setInclude] = useState(false);
  const context = include && suggestion ? suggestion : intent;
  const call = embedded || intent.walk;
  const billing = intent.selection === "billing";
  const access = intent.selection === "access";
  const plan = !access && !billing && intent.planName;
  const choices = access || billing ? [] :
    [context.planName, context.period, context.market, context.forecast, context.role].filter(Boolean);
  const heading = access ? ["Get help", "signing in."] : billing ? ["Ask about", "billing."] :
    call ? ["Request a", "walkthrough."] : plan ? ["Ask about", plan + "."] : ["Talk to", "Civant."];
  const lead = access ? "Tell us what happened when you tried to sign in and which workspace you need to access." :
    billing ? "Have a question about an invoice, a renewal or your subscription? Tell us which company it’s for." :
    call ? "Bring one product and one market. In 20 minutes, we’ll show you who buys, who wins and when to act." :
    plan === "Custom" ? "Tell us how your team works and which markets you cover. We’ll help you work out what you need." :
    "Have a question about a market, a buyer or a plan? Tell us what you’re working on.";
  const topic = call ? "20-minute walkthrough request" : plan ? "Plan enquiry" :
    intent.selection ? topics[intent.selection][0] : "General enquiry";
  const subject = ["Civant", topic, ...choices].join(" | ");
  const action = call ? "Request a walkthrough by email" : access ? "Email about sign-in" :
    billing ? "Email billing support" : plan ?
      "Email about " + plan + (intent.period ? " · " + intent.period : "") : "Email Civant";

  const panel = (
    <div className={s.paper} id="contact-form" tabIndex={-1} aria-labelledby="enquiry-title" role="region">
      <h2 id="enquiry-title">{call ? "Your 20-minute call" : access ? "Sign-in help" :
        billing ? "Billing support" : plan ? "Your plan enquiry" : "How can we help?"}</h2>
      {choices.length > 0 && <p className={s.context}><Globe2 size={17} aria-hidden />{choices.join(" · ")}</p>}
      <p className={s.guide}>
        {call ? "Tell us what you sell, which buyers you want to reach and when you’re free. We’ll agree a time by email." :
          access || billing ? "Leave out passwords, verification codes, sign-in links and payment details." :
          plan ? "Include your team size, the markets you’re interested in and any questions about the plan." :
          "Include a short description of what you need. Please leave out passwords and payment details."}
      </p>
      {suggestion && <label className={s.suggestion}>
        <input type="checkbox" checked={include} onChange={event => setInclude(event.target.checked)} />
        <span>Include the example I viewed · {suggestion.market} · {suggestion.forecast}</span>
      </label>}
      <a className={s.action} href={"mailto:" + inbox + "?subject=" + encodeURIComponent(subject)}
        aria-describedby="email-hint">
        <Mail size={18} aria-hidden />{action}
      </a>
      <p className={s.note} id="email-hint">Send your message in your email app or write directly to
        {" "}<span className={s.address}>{inbox}</span>.</p>
      <Link className={s.privacy} href="/legal/privacy">Privacy policy</Link>
    </div>
  );
  if (embedded) return panel;
  return <section className={s.contact} aria-labelledby="contact-title">
    <div className={s.wrap}>
      <div className={s.intro}>
        <p className={s.label}>{billing || access ? "Account support" : call ? "20-minute call" : "Contact"}</p>
        <h1 id="contact-title">{heading[0]} <span>{heading[1]}</span></h1>
        <p>{lead}</p>
        {call ? <div className={s.hint}><Clock3 size={19} aria-hidden />A request doesn’t reserve a time.</div> :
          <Link className={s.link} href={billing || access ? "/billing" : intent.walkthroughHref}>
            {billing || access ? "Account and billing" : "Request a walkthrough"} <ArrowRight size={18} aria-hidden />
          </Link>}
        {!call && !billing && !access && (
          <a className={s.executive} href="#executive-enquiries">Executive enquiries</a>
        )}
      </div>
      {panel}
    </div>
  </section>;
}

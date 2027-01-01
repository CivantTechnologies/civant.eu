import { examples, markets } from "../app/concept/examples.ts";

export type Search = Record<string, string | string[] | undefined>;
const single = (value: Search[string]) => typeof value === "string" ? value : "";
const roles = { sales:"Sales", marketing:"Marketing", accounts:"Account management", technical:"Technical", partnerships:"Partnerships", leadership:"Leadership" };
const plans = { vanguard:"Vanguard", summit:"Summit", custom:"Custom" };
export const topics = {
  walkthrough: ["20-minute walkthrough", "Platform & Market Fit"],
  platform: ["Platform and markets", "Platform & Market Fit"],
  "custom-plan": ["Custom plan", "Custom Plan"],
  billing: ["Subscription and billing", "Subscription and billing"],
  access: ["Sign-in help", "Account access"],
  partnership: ["Partnerships", "Partnerships"],
  research: ["Research", "Research & Collaboration"],
  grants: ["Grants and funding", "Grants & Funding"],
  investment: ["Investment and finance", "Investment & Finance"],
} as const;
export type Topic = keyof typeof topics;

// Only carry known public selections. Never forward receipt IDs, form data,
// authentication parameters, or a stale forecast from another journey.
export function contactIntent(query: Search) {
  const role = single(query.role) as keyof typeof roles;
  const plan = single(query.plan) as keyof typeof plans;
  const topic = single(query.topic) as Topic;
  const country = markets.find(m => m.slug === single(query.market));
  const forecast = examples.find(e => e.scene === single(query.example) && (!query.market || country?.market === e.market));
  const walk = topic === "walkthrough";
  const planName = Object.hasOwn(plans,plan) ? plans[plan] : "";
  const cycle=planName && plan!=="custom" ? single(query.billing) : "";
  const period=cycle==="annual"?"Annual":cycle==="monthly"?"Monthly":"";
  const selection: Topic | "" = plan === "custom" && (walk || !topic) ? "custom-plan" :
    Object.hasOwn(topics,topic) ? topic : planName ? "platform" : "";
  const params = new URLSearchParams({topic:"walkthrough"});
  if (planName) params.set("plan",plan);
  if (period) params.set("billing",cycle);
  if (country) params.set("market",country.slug);
  if (forecast) params.set("example",forecast.scene);
  if (Object.hasOwn(roles,role)) params.set("role",role);
  const href="/contact?"+params.toString();
  params.delete("topic");
  return {
    selection, walk, planName, period, href,
    walkthroughHref:"/walkthrough/"+(params.size?"?"+params.toString():""),
    market: country?.market ?? forecast?.market ?? "",
    forecast: forecast?.category ?? "",
    role: Object.hasOwn(roles,role) ? roles[role] : "",
  };
}
export type Intent = ReturnType<typeof contactIntent>;

export function enquiryDetails(intent:Intent, topic:Topic, message:string, availability:string) {
  const original = topic === intent.selection && topic !== "access";
  const call = topic === "walkthrough" || (original && intent.walk);
  return {
    reason: topics[topic][1],
    message: [
      call && "Request for a 20-minute walkthrough",
      original && intent.planName && "Plan: "+intent.planName,
      original && intent.period && "Billing: "+intent.period,
      original && intent.market && "Market: "+intent.market,
      original && intent.forecast && "Forecast example: "+intent.forecast,
      original && intent.role && "Team: "+intent.role,
      call && availability.trim() && "Availability: "+availability.trim(),
      message.trim()
    ].filter(Boolean).join("\n")
  };
}

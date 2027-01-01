export const standardPlans = {
  vanguard: { name: "Vanguard", monthly: 299, annual: 2988, seats: 1, alerts: 10, competitors: 5, briefs: 50 },
  summit: { name: "Summit", monthly: 699, annual: 7188, seats: 3, alerts: 50, competitors: 25, briefs: 100 },
} as const;

export type PlanKey = keyof typeof standardPlans;
export type Billing = "monthly" | "annual";

// Only describes the first step once access is confirmed. Never grants access.
export function firstStep(key: PlanKey) {
  return key === "vanguard"
    ? "Once you have access, start with a buyer alert for your priority market."
    : "Once you have access, invite up to two colleagues and set up your first buyer alert.";
}

export function yearCost(key: PlanKey, billing: Billing) {
  const plan = standardPlans[key];
  return billing === "annual" ? plan.annual : plan.monthly * 12;
}

export const euro = (value: number) => "€" + value.toLocaleString("en-IE", {
  minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  maximumFractionDigits: 2,
});

export const inputs = [
  { key: "people", label: "People involved", initial: "5", step: 1, max: 1000, min: 1 },
  { key: "hours", label: "Hours per person", initial: "40", step: 1, max: 10000, min: 0 },
  { key: "rate", label: "Hourly cost", initial: "50", step: 5, max: 10000, min: 0 },
  { key: "preHours", label: "Pre-bid team hours", initial: "0", step: 1, max: 100000, min: 0 },
  { key: "preRate", label: "Pre-bid hourly cost", initial: "50", step: 5, max: 10000, min: 0 },
  { key: "expenses", label: "Direct expenses", initial: "0", step: 100, max: 10000000, min: 0 },
] as const;
export type InputKey = typeof inputs[number]["key"];
export type Values = Record<InputKey, string>;
export type Comparison = { values: Values; plan: PlanKey; billing: Billing };
export const initialComparison: Comparison = {
  values: Object.fromEntries(inputs.map(field => [field.key, field.initial])) as Values,
  plan: "summit",
  billing: "monthly",
};

export function validField(key: InputKey, text: string) {
  if (typeof text !== "string" || text.length > 12) return null;
  const field = inputs.find(f => f.key === key);
  const format = key === "people" ? /^\d+$/ : /^\d+(?:[.,]\d{1,2})?$/;
  if (!field || !format.test(text)) return null;
  const value = Number(text.replace(",", "."));
  return value >= field.min && value <= field.max ? value : null;
}

function hundredths(value: number) {
  return Math.round(value * 100);
}

// The largest product is 10^15, within the safe integer range. Round each
// staff line to the nearest cent before adding the displayed line amounts.
function staffCents(hourUnits: number, rate: number) {
  return Math.round(hourUnits * hundredths(rate) / 100);
}

export function bidCost(fields: Values) {
  const people = validField("people", fields.people);
  const hours = validField("hours", fields.hours);
  const rate = validField("rate", fields.rate);
  const preHours = validField("preHours", fields.preHours);
  const preRate = validField("preRate", fields.preRate);
  const expenses = validField("expenses", fields.expenses);
  if (people === null || hours === null || rate === null ||
      preHours === null || preRate === null || expenses === null) return null;

  // Pre-bid hours already cover the whole team. Expenses are a single total.
  const bidUnits = people * hundredths(hours);
  const preUnits = hundredths(preHours);
  const bid = staffCents(bidUnits, rate);
  const pre = staffCents(preUnits, preRate);
  return {
    cost: (bid + pre + hundredths(expenses)) / 100,
    totalHours: (bidUnits + preUnits) / 100,
    bidHours: bidUnits / 100,
    bidStaff: bid / 100,
    preHours,
    preStaff: pre / 100,
    expenses,
  };
}

// Only editable figures and known switches travel between Home and Pricing.
// Invalid input stays blank on restore. Do not retain free text or computed fees.
export function encodeComparison({ values, plan, billing }: Comparison) {
  const amounts = Object.fromEntries(inputs.map(({ key }) => {
    const text = values[key];
    return [key, validField(key, text) === null ? "" : text];
  }));
  return JSON.stringify({
    version: 2,
    values: amounts,
    plan: plan === "vanguard" ? "vanguard" : "summit",
    billing: billing === "annual" ? "annual" : "monthly",
  });
}

export function decodeComparison(raw: string | null): Comparison {
  if (!raw || raw.length > 1024) return initialComparison;
  try {
    const { version, values, plan, billing } = JSON.parse(raw);
    if (version !== undefined && version !== 2) return initialComparison;
    if (plan !== "vanguard" && plan !== "summit") return initialComparison;
    if (billing !== "monthly" && billing !== "annual") return initialComparison;
    if (!values || typeof values !== "object" || Array.isArray(values)) return initialComparison;
    // The original, unversioned schema had only people, hours and rate.
    const restored = { ...initialComparison.values };
    for (const { key } of inputs) {
      let text = values[key];
      if (version === undefined && key !== "people" && key !== "hours" && key !== "rate") {
        if (text !== undefined) return initialComparison;
        continue;
      }
      if (typeof text !== "string") return initialComparison;
      // The previous calculator accepted an unfinished decimal separator.
      if (version === undefined && key !== "people") text = text.replace(/^(\d+)[.,]$/, "$1");
      if (text !== "" && validField(key, text) === null) return initialComparison;
      restored[key] = text;
    }
    return { values: restored, plan, billing };
  } catch {
    return initialComparison;
  }
}

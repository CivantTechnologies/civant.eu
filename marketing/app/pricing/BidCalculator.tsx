"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, Clock3, Minus, Plus, RotateCcw } from "lucide-react";
import { bidCost, decodeComparison, encodeComparison, euro, initialComparison, inputs, standardPlans, validField, yearCost } from "./cost";
import { bidCostGuide } from "../../lib/bidCostGuide";
import type { Billing, Comparison, InputKey, PlanKey } from "./cost";
import s from "./Pricing.module.css";

export type BillingProps = { billing: Billing; setBilling: (value: Billing) => void };

export function BillingSwitch({ billing, setBilling }: BillingProps) {
  return (
    <div role="group" aria-label="Billing frequency" className={s.switch}>
      {(["monthly", "annual"] as const).map(period => (
        <button key={period} type="button" onClick={() => setBilling(period)}
          aria-pressed={billing === period}>{period === "monthly" ? "Monthly" : "Annual"}</button>
      ))}
    </div>
  );
}

const storageKey = "civant.bidComparison.v1";

// Both routes render the same static example. Read after hydration and only
// write in response to an edit, so mounting a page cannot reset the estimate.
export function useBidComparison() {
  const [comparison, setComparison] = useState(initialComparison);
  useLayoutEffect(() => {
    function restore() {
      try {
        setComparison(decodeComparison(window.sessionStorage.getItem(storageKey)));
      } catch {
        // The calculator remains usable when the browser blocks storage.
      }
    }
    restore();
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  function update(patch: Partial<Comparison>) {
    const next = { ...comparison, ...patch };
    setComparison(next);
    try {
      window.sessionStorage.setItem(storageKey, encodeComparison(next));
    } catch {
      // Private browsing or a full storage quota can prevent writes.
    }
  }
  return { comparison, update };
}

export function HomeBidCalculator() {
  const model = useBidComparison();
  return (
    <div className={s.page}>
      <BidCalculator home {...model} />
    </div>
  );
}

const hints: Partial<Record<InputKey, string>> = {
  rate: "Include employer costs and overheads.",
  preHours: "Total across the team, excluding hours above.",
  preRate: "Use the average cost of that team’s time.",
  expenses: "Travel, demos, external advice and materials.",
};

function CostField({ field, text, change }: {
  field: typeof inputs[number];
  text: string;
  change: (key: InputKey, value: string) => void;
}) {
  const { key, step, min, max, label } = field;
  const value = validField(key, text);
  const currency = key === "rate" || key === "preRate" || key === "expenses";
  const hint = hints[key];
  const description = [hint && key + "-hint", value === null && key + "-error"].filter(Boolean).join(" ");
  function adjust(sign: number) {
    const next = Math.min(max, Math.max(min, (value ?? min) + sign * step));
    change(key, String(Math.round(next * 100) / 100));
  }
  return (
    <div className={s.field}>
      <div>
        <label htmlFor={key}>{label}</label>
        {hint && <small id={key + "-hint"}>{hint}</small>}
      </div>
      <div className={s.step} data-error={value === null}>
        <button type="button" disabled={value === min} onClick={() => adjust(-1)}
          aria-label={"Decrease " + label.toLowerCase()}><Minus size={16} aria-hidden /></button>
        {currency && <span aria-hidden>€</span>}
        <input id={key} inputMode={key === "people" ? "numeric" : "decimal"} value={text}
          aria-label={currency ? label + " in euros" : undefined} autoComplete="off"
          aria-describedby={description || undefined} aria-invalid={value === null}
          onChange={event => change(key, event.target.value)} />
        <button type="button" disabled={value === max} onClick={() => adjust(1)}
          aria-label={"Increase " + label.toLowerCase()}><Plus size={16} aria-hidden /></button>
      </div>
      {value === null && <small id={key + "-error"} role="alert">
        Enter {key === "people" ? "a whole number" : "a number with up to two decimals"} from {min} to {max.toLocaleString("en-IE")}.
      </small>}
    </div>
  );
}

export function BidCalculator({ comparison, update, home = false }: ReturnType<typeof useBidComparison> & { home?: boolean }) {
  const [comparing, setComparing] = useState(!home);
  const [expanded, setExpanded] = useState(false);
  const { values, plan: key, billing } = comparison;
  const plan = standardPlans[key];
  const estimate = bidCost(values);
  const isExample = inputs.every(field => validField(field.key, values[field.key]) === Number(field.initial));
  const hasExtras = estimate && (estimate.preHours > 0 || estimate.expenses > 0);
  const extrasInvalid = inputs.slice(3).some(({key}) => validField(key, values[key]) === null);
  const showExtras = expanded || extrasInvalid;
  const fee = yearCost(key, billing);
  const delta = estimate && Math.round((estimate.cost - fee) * 100) / 100;
  const max = Math.max(estimate?.cost ?? 0, fee);
  const period = billing === "annual" ? "1 annual payment" : "12 monthly payments";
  const hourlyRate = validField("rate", values.rate);
  const amount = estimate ? euro(estimate.cost) : "Check inputs";
  const fields = inputs.map(field => (
    <CostField key={field.key} field={field} text={values[field.key]}
      change={(k, value) => {
        // Keep a recovered invalid field in view when the user corrects it.
        if (extrasInvalid) setExpanded(true);
        update({ values: { ...values, [k]: value } });
      }} />
  ));
  return (
    <section id={home ? "bid-calculator" : "roi-calculator"} className={s.calculator} data-home={home} aria-labelledby="bid-title">
      <div className={s.wrap}>
        <div className={s.inputs}>
          <div className={s.kicker}>Bid cost calculator</div>
          <h2 id="bid-title">What did your last <span>bid</span> cost to prepare?</h2>
          <p>Enter the time your team spent preparing the bid.</p>
          {fields.slice(0, 3)}
          <button type="button" className={s.extras} aria-expanded={showExtras} aria-controls="additional-costs"
            onClick={() => setExpanded(!showExtras)} disabled={extrasInvalid}>
            {hasExtras || showExtras ? "Pre-bid time and expenses" : "Add pre-bid time and expenses"}
            <ChevronDown size={18} aria-hidden />
          </button>
          <div id="additional-costs" hidden={!showExtras}>
            <p className={s.help}>Count only additional work and expenses. Leave amounts at zero if they’re already included.</p>
            {fields.slice(3)}
          </div>
          <button type="button" className={s.reset} onClick={() => {
            update({ values: initialComparison.values });
            setExpanded(false);
          }}><RotateCcw size={15} aria-hidden />Reset example</button>
        </div>
        <div className={s.results}>
          <div className={s.total} role="status" aria-atomic="true">
            <h3>{isExample ? "Example staff cost" : "Estimated bid cost"}</h3>
            <strong data-bid-total="" data-large={amount.length > 10}>{amount}</strong>
            {estimate ? <>
              <p><Clock3 size={19} aria-hidden />{estimate.totalHours.toLocaleString("en-IE")} staff {estimate.totalHours === 1 ? "hour" : "hours"}
                {!hasExtras && hourlyRate !== null && " at " + euro(hourlyRate) + " per hour"}</p>
              {hasExtras && <dl className={s.bill} data-bid-breakdown="">
                <div><dt>Bid preparation · {estimate.bidHours.toLocaleString("en-IE")} h</dt><dd>{euro(estimate.bidStaff)}</dd></div>
                <div><dt>Pre-bid work · {estimate.preHours.toLocaleString("en-IE")} h</dt><dd>{euro(estimate.preStaff)}</dd></div>
                <div><dt>Direct expenses</dt><dd>{euro(estimate.expenses)}</dd></div>
              </dl>}
              {isExample && <small className={s.example}>This example illustrates a complex bid. It’s neither an average nor a minimum.</small>}
            </> : <p>Check the highlighted fields.</p>}
          </div>
          <button type="button" className={s.reveal} aria-expanded={comparing}
            aria-controls="bid-comparison" onClick={() => setComparing(!comparing)}>
            Compare with a year of Civant <ChevronDown size={19} aria-hidden />
          </button>
          <div id="bid-comparison" hidden={!comparing}>
            {comparing && <>
              <div className={s.pick}>
                <label>
                  <select aria-label="Compare a plan" value={key} onChange={e => update({ plan: e.target.value as PlanKey })}>
                    <option value="vanguard">Vanguard</option><option value="summit">Summit</option>
                  </select>
                  <ChevronDown size={17} aria-hidden />
                </label>
                <BillingSwitch billing={billing} setBilling={period => update({ billing: period })} />
              </div>
              <div aria-live="polite" aria-atomic="true" className={s.figures}>
                {estimate && delta !== null ? <>
                  <div className={s.barText}>One bid<b>{amount}</b></div>
                  <div aria-hidden className={s.track}><span style={{ width: (estimate.cost / max * 100) + "%" }}/></div>
                  <div className={s.compare}><span>Civant {plan.name} · <span className={s.cadence}>{period}</span></span><b data-plan-fee="">{euro(fee)}</b></div>
                  <div aria-hidden className={s.track}><span style={{ width: (fee / max * 100) + "%" }}/></div>
                  <p data-bid-verdict="" aria-describedby="bid-plan-note">
                    Your estimated bid cost is {delta === 0 ? "the same as" :
                      <><b>{euro(Math.abs(delta))} {delta > 0 ? "more" : "less"}</b> than</>} a year of Civant.<sup aria-hidden="true">*</sup>
                  </p>
                  <small id="bid-plan-note" data-plan-note="">
                    <span aria-hidden="true">*</span> Based on Civant {plan.name}, {period}, excluding VAT and extra seats. The difference does not predict savings.
                  </small>
                </> : <p>Check your figures to compare costs.</p>}
              </div>
              {home && <Link className={s.comparePlans} href="/pricing/">View pricing <ArrowRight size={16} aria-hidden /></Link>}
            </>}
          </div>
          <div className={s.beforeBidding}>
            <h3>What could you have checked first?</h3>
            <p>Check past awards in Civant. Confirm eligibility in the current tender documents before you commit.</p>
            <Link href="/walkthrough/">Request a walkthrough <ArrowRight size={17} aria-hidden /></Link>
          </div>
        </div>
        <aside className={s.research} aria-label="Research behind the calculator">
          <p>For procurement procedures above EU thresholds across the EU27 (excluding the UK) in 2019–2024, the European Commission estimated an average administrative cost of <b>€11,400 per bidder</b>, including expenses.</p>
          <Link href={bidCostGuide.href}><BookOpen size={17} aria-hidden />Read the research behind these figures</Link>
        </aside>
      </div>
    </section>
  );
}

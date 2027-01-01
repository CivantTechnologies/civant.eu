"use client";

import { walkthroughCta } from "../../lib/bookingMode";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight, Bell, BriefcaseBusiness, Building2, ChartNoAxesColumn, Check, ChevronDown,
  ChevronLeft, ChevronRight, Maximize2, Minus, Plus, Radar, Search, X,
} from "lucide-react";
import { chosenExample, rememberExample } from "../../lib/journey";
import { examples, sceneSrc, type Example } from "../concept/examples";
import s from "./Platform.module.css";

const steps = [
  { slug: "forecast", name: "Forecast", icon: Radar, question: "What evidence could indicate a renewal?" },
  { slug: "buyers", name: "Buyers", icon: Building2, question: "What did the buyer purchase previously?" },
  { slug: "competitors", name: "Competitors", icon: ChartNoAxesColumn, question: "Who supplied the buyer before?" },
  { slug: "finder", name: "Finder", icon: Search, question: "What should you look for in the notice?" },
  { slug: "alerts", name: "Alerts", icon: Bell, question: "How will you spot a new notice?" },
  { slug: "bids", name: "Bids", icon: BriefcaseBusiness, question: "Is the work right for your team?" },
] as const;
type Step = (typeof steps)[number]["slug"];

const otherScreens = [
  { slug: "panorama", name: "Panorama", alt: "Panorama shows upcoming opportunities, active bids and market developments." },
  { slug: "reports", name: "Reports", alt: "In Reports, choose the markets, time period and sections to include." },
] as const;
type Screen = (typeof otherScreens)[number];

function Evidence({ example, step }: { example: Example; step: Step }) {
  const { market, category } = example;
  if (step === "forecast") return <>
    <div className={s.searchRows}>
      <div><span>Look up</span><b>Last award</b></div>
      <div><span>Check</span><b>Contract term and any extensions</b></div>
      <div><span>Confirm</span><b>Published notices</b></div>
    </div>
    <p>These are inputs to investigate before estimating a renewal window. This scenario contains no actual prediction.</p>
    <p className={s.insight}>{example.observation}</p>
  </>;
  if (step === "buyers") return <>
    <div className={s.searchRows}>
      <div><span>Look up</span><b>Past awards</b></div>
      <div><span>Review</span><b>{example.review}</b></div>
    </div>
    <p>Check previous scope, award values and dates. The budget of a new tender may differ.</p>
    <p className={s.insight}>{example.question}</p>
  </>;
  if (step === "competitors") return <>
    <div className={s.searchRows}>
      <div><span>Look up</span><b>Published award notices</b></div>
      <div><span>Compare</span><b>Previous suppliers and scope</b></div>
    </div>
    <p>{example.supplierCheck}</p>
  </>;
  if (step === "finder") return <>
    <div className={s.searchRows}>
      <div><span>Country</span><b>{market}</b></div>
      <div><span>Sector</span><b>{category}</b></div>
    </div>
    <p>{example.search}</p>
  </>;
  if (step === "alerts") return <>
    <div className={s.searchRows}>
      <div><span>Follow</span><b>This public buyer</b></div>
      <div><span>Market</span><b>{market}</b></div>
      <div><span>Sector</span><b>{category}</b></div>
    </div>
    <p>Track this buyer and set an alert for matching notices. Check the original notice for the deadline and requirements.</p>
  </>;
  return <>
    <ul className={s.checklist}>
      {example.criteria.map((criterion, index) => <li key={criterion}>
        <label><input type="checkbox" /><Check size={16} aria-hidden /><span>{criterion}</span></label>
        <span>{["Sales", "Bid team", "Delivery"][index]}</span>
      </li>)}
    </ul>
    <p>{example.check}</p>
  </>;
}

export function ProductTour() {
  const [example, setExample] = useState(examples[0]);
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState<Screen | null>(null);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const tour = useRef<HTMLDivElement>(null);
  const booking = useRef<HTMLAnchorElement>(null);
  const active = steps[selected];

  function openScreen(screen: Screen) {
    setExpanded(screen);
    dialog.current?.showModal();
  }
  const next = (selected + 1) % steps.length;
  const previous = (selected + steps.length - 1) % steps.length;

  useEffect(() => {
    function followAnchor() {
      const explicit = new URLSearchParams(location.search).get("example");
      const item = examples.find(e => e.scene === explicit);
      setExample(item ?? chosenExample() ?? examples[0]);
      if (item) rememberExample(item);
      const slug = location.hash.slice(1);
      const index = steps.findIndex(step => step.slug === slug);
      const extra = otherScreens.find(screen => screen.slug === slug);
      if (index >= 0) setSelected(index);
      if (index >= 0 || extra) {
        tour.current?.scrollIntoView({ block: "nearest" });
        if (extra) {
          setExpanded(extra);
          dialog.current?.showModal();
        }
      }
    }
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, []);

  useEffect(() => {
    // On small screens the final step can extend beyond the fold, especially for longer examples.
    if (active.slug === "bids" && window.matchMedia("(max-width: 1120px)").matches) {
      booking.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [active.slug, example]);

  function choose(index: number) {
    setSelected(index);
    window.history.replaceState(window.history.state, "", "#" + steps[index].slug);
  }

  function changeBuyer(scene: string) {
    const item = examples.find(e => e.scene === scene);
    if (!item) return;
    setExample(item);
    rememberExample(item);
    const url = new URL(location.href);
    url.searchParams.set("example", scene);
    window.history.replaceState(window.history.state, "", url);
  }

  function move(event: KeyboardEvent<HTMLButtonElement>) {
    const keys: Record<string, number> = {
      ArrowDown: next, ArrowRight: next, ArrowUp: previous, ArrowLeft: previous,
      Home: 0, End: steps.length - 1,
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    choose(keys[event.key]);
    tour.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[keys[event.key]].focus();
  }

  return (
    <div className={s.tour} ref={tour}>
      <div className={s.rail}>
        <div className={s.tabs} role="tablist" aria-label="Product tour" aria-orientation="vertical">
          {steps.map(({ name, slug, icon: Icon, question }, i) => (
            <button type="button" key={slug} id={"feature-" + slug} role="tab"
              aria-controls="tour-screen" aria-selected={i === selected} tabIndex={i === selected ? 0 : -1}
              onKeyDown={move} onClick={() => choose(i)}>
              <Icon size={22} strokeWidth={1.7} aria-hidden />
              <span>{name}<span className={s.description}>{question}</span></span>
              <ChevronRight className={s.forward} size={18} aria-hidden />
            </button>
          ))}
        </div>
        <div className={s.mobile}>
          <label>
            <active.icon size={20} aria-hidden />
            <select aria-label="Explore a platform feature" value={selected} onChange={event => choose(Number(event.target.value))}>
              {steps.map((step, i) => <option value={i} key={step.slug}>{step.name}</option>)}
            </select>
            <ChevronDown size={20} aria-hidden />
          </label>
        </div>
      </div>
      <div className={s.panel} id="tour-screen" role="tabpanel" aria-label={active.name} data-step={active.slug} tabIndex={0}>
        <div className={s.barTop}>
          <Image className={s.scene} data-scene={example.scene} src={sceneSrc(example.scene)} alt="" fill sizes="(max-width: 780px) 100vw, 60vw" />
          <label>
            <span>Illustrative research scenario</span>
            <select aria-label="Choose a research scenario" value={example.scene} onChange={event => changeBuyer(event.target.value)}>
              {examples.map(e => <option key={e.scene} value={e.scene}>{e.market} · {e.category}</option>)}
            </select>
            <ChevronDown size={17} aria-hidden />
          </label>
          <div className={s.stepper}>
            <button type="button" aria-label="Previous step" onClick={() => choose(previous)}><ChevronLeft size={18} aria-hidden /></button>
            <span>{selected+1} / {steps.length}</span>
            <button type="button" aria-label="Next step" onClick={() => choose(next)}><ChevronRight size={18} aria-hidden /></button>
          </div>
        </div>
        <div className={s.progress} aria-hidden="true"><i style={{width:(selected+1)/steps.length*100+"%"}} /></div>
        <div className={s.body} aria-live="polite">
          {selected < 3 ? (
            <div className={s.sourceLine}>
              <span className={s.source}>Illustrative workflow · No live forecast</span>
              <Link href="/#product-demo">View sample screens <ArrowRight size={15} aria-hidden /></Link>
            </div>
          ) : (
            <div className={s.workflow}>
              <span className={s.source}>Suggested workflow · {active.name}</span>
              {active.slug === "alerts" && <small>Example only. No alert has been created.</small>}
              {active.slug === "bids" && <small><span>Try the checklist. </span>Nothing is saved or submitted.</small>}
            </div>
          )}
          <h2>{active.question}</h2>
          <Evidence key={example.scene + active.slug} example={example} step={active.slug}/>
        </div>
        <div className={s.bottom}>
          {selected === steps.length-1 ? <Link ref={booking} className={s.primary} href={`/walkthrough/?example=${example.scene}&market=${example.slug}`}>{walkthroughCta} <ArrowRight size={17} aria-hidden /></Link> :
            <button type="button" onClick={()=>choose(next)}>Next · {steps[next].name} <ArrowRight size={18} aria-hidden /></button>}
          {selected < 2 && <Link href="/methodology/">How forecasts work</Link>}
        </div>
      </div>
      <div className={s.more}>
        <Link href="/#product-demo">Try the interactive demo <ArrowRight size={16} aria-hidden /></Link>
        <span>Research scenarios, not identified buyers. <Link href="/#past-forecast">Read a historical case</Link></span>
        <div>
          <span>Other app screens</span>
          {otherScreens.map(screen => (
            <button type="button" key={screen.slug} aria-haspopup="dialog" onClick={() => openScreen(screen)}>{screen.name} <Maximize2 size={14} aria-hidden /></button>
          ))}
        </div>
      </div>
      <dialog className={s.dialog} data-record={false} ref={dialog} aria-labelledby="feature-title" onClose={() => {
        setZoom(false);
        setExpanded(null);
        if (otherScreens.some(screen => "#" + screen.slug === window.location.hash)) {
          window.history.replaceState(window.history.state, "", "#" + active.slug);
        }
      }}>
        <div className={s.dialogBar}>
          <h2 id="feature-title">{expanded?.name + " · Recorded sample"}</h2>
          <button type="button" aria-label={zoom ? "Fit to screen" : "Zoom in"} onClick={() => setZoom(!zoom)}>
            {zoom ? <Minus size={20} aria-hidden /> : <Plus size={20} aria-hidden />}
          </button>
          <button type="button" aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X size={21} aria-hidden /></button>
        </div>
        {expanded && <>
          <div className={s.fullScreen} data-zoom={zoom} tabIndex={0}>
            <div className={s.screenCrop} data-type={expanded.slug}>
              <Image src={"/screenshots/" + expanded.slug + ".webp"} alt={expanded.alt} width={1440} height={810} loading="eager" />
            </div>
          </div>
          <p>{expanded.alt} Recorded sample screen with account details hidden; not current market data.</p>
        </>}
      </dialog>
    </div>
  );
}

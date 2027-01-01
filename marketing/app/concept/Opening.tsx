"use client";

import { localPreview, walkthroughCta } from "../../lib/bookingMode";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Radar,
} from "lucide-react";
import { examples, markets, sceneSrc, type Example } from "./examples";
import { chosenExample, rememberExample } from "../../lib/journey";
import { CookieDesk } from "../../components/site/CookieSettings";
import { MiniWorkspace } from "./MiniWorkspace";
import { PastForecast } from "./PastForecast";
import s from "./Opening.module.css";

const walkthrough = "/walkthrough/";

function MarketMark({ slug }: Pick<Example, "slug">) {
  return <span className={s.stripes} data-market={slug} aria-hidden="true"><i /><i /><i /></span>;
}

function PortalStrip() {
  return (
    <section className={s.portals} aria-labelledby="portal-headline">
      <div className={s.wrap}>
        <h2 id="portal-headline">How many of these did you check this morning?</h2>
        <p>Search tenders, contract awards and buyer activity across eight European markets from one platform.</p>
        <ul className={s.marks} aria-label="Public procurement portals by market">
          {markets.map(({ market, slug, portal }) => (
            <li key={slug}>
              <Link href={"/markets/" + slug}>
                <MarketMark slug={slug} />
                <span className={s.sourceName}>{portal}</span>
                <span className={s.region}>{market}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className={s.textLink} href="/markets">Explore all {markets.length} markets <ArrowRight size={17} aria-hidden /></Link>
      </div>
    </section>
  );
}

type DemoProps = {
  example: Example;
  choose: (index: number) => void;
};

function ProductExamples({ example, choose }: DemoProps) {
  return (
    <section id="product-demo" className={s.demo} aria-labelledby="workspace-title" tabIndex={-1}>
      <div className={s.wrap}><MiniWorkspace /></div>
      <details className={s.wrap + " " + s.extras}>
        <summary>Explore three research examples <ChevronDown size={18} aria-hidden /></summary>
        <div id="forecast-example" className={s.demoGrid} role="region" aria-labelledby="demo-heading" tabIndex={-1}>
          <div className={s.story}>
            <div className={s.kicker}>Illustrative research examples</div>
            <h2 id="demo-heading">What should you check before bidding?</h2>
            <p>Explore research scenarios in Belgium and Finland. These examples show questions to investigate, not live tenders or forecast evidence.</p>
            <label className={s.picker}>
              <MarketMark slug={example.slug} />
              <select aria-label="Choose a research example by sector" value={example.category}
                onChange={event => choose(examples.findIndex(item => item.category === event.target.value))}>
                {examples.map(item => (
                  <option key={item.category} value={item.category}>{item.category} · {item.market}</option>
                ))}
              </select>
              <ChevronDown size={18} aria-hidden />
            </label>
            <Link className={s.primary} href={`${walkthrough}?example=${example.scene}&market=${example.slug}`}>{walkthroughCta} <ArrowRight size={19} aria-hidden /></Link>
          </div>
          <div className={s.screen}>
            <div className={s.screenTop}>
              <Image src="/civant-logo.png" alt="Civant" width={104} height={38} />
              <span>Buyer research · Example</span>
            </div>
            <div className={s.record} aria-live="polite" aria-atomic="true">
              <div className={s.buyer}>
                <h3>{example.category} · {example.market}</h3>
                <p>{example.observation}</p>
              </div>
              <div className={s.past}>
                <div><span>Look up</span><strong>Past awards</strong></div>
                <div><span>Check</span><strong>{example.review}</strong></div>
              </div>
              <p className={s.pastNote}>Illustrative scenario, not an identified buyer or current forecast.</p>
              <div className={s.decision}>
                <h4>{example.question}</h4>
                <p>{example.check}</p>
              </div>
            </div>
            <div className={s.sourceLine}>
              <Link href={"/platform/?example=" + example.scene + "#buyers"} onClick={() => rememberExample(example)}>
                Explore buyer research <ArrowRight size={16} aria-hidden />
              </Link>
              <Link href="/methodology/">How forecasts work</Link>
            </div>
          </div>
        </div>
      </details>
      <div className={s.wrap}><PastForecast /></div>
    </section>
  );
}

export function Opening() {
  const [picked,setPicked] = useState(false);
  const [index, setIndex] = useState(0);
  const [scenes, setScenes] = useState([examples[0].scene]);
  const example = examples[index];
  useEffect(() => {
    const saved = chosenExample();
    if (saved) {
      setScenes(old => old.includes(saved.scene) ? old : [...old, saved.scene]);
      setPicked(true);
      setIndex(examples.indexOf(saved));
    }
  }, []);

  function choose(next: number) {
    setPicked(true);
    rememberExample(examples[next]);
    const scene = examples[next].scene;
    setScenes(old => old.includes(scene) ? old : [...old, scene]);
    setIndex(next);
  }
  function step(direction: number) {
    choose((index + direction + examples.length) % examples.length);
  }

  return (
    <>
      <section className={s.hero} aria-labelledby="civant-headline">
        <div className={s.photo} aria-hidden="true">
          {scenes.map((scene, i) => (
            <Image key={scene} src={sceneSrc(scene)} alt=""
              data-scene={scene} data-active={example.scene === scene} fill
              priority={i === 0} loading={i ? "eager" : undefined} />
          ))}
        </div>
        <div className={s.wrap + " " + s.heroGrid}>
          <div className={s.intro}>
            <div className={s.kicker}>Public procurement intelligence</div>
            <h1 id="civant-headline">Win <span className="hero-before">before</span><br /> the tender.</h1>
            <p>Know who buys, who wins and when to act.</p>
            <div className={s.actions}>
              <Link className={s.primary} href={!localPreview && picked ? walkthrough+"?suggest="+example.scene : walkthrough}>
                {walkthroughCta} <ArrowRight size={18} aria-hidden />
              </Link>
              <Link className={s.secondary} href="/platform/">
                See the platform <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
          </div>
          <CookieDesk slot="intro" />
          <div className={s.callout} role="group" aria-label="Civant market examples">
            <div className={s.toolbar}>
              <h2 className={s.calloutLabel}><Radar size={17} aria-hidden />Buyer research</h2>
              <button type="button" onClick={() => step(-1)} aria-label="Previous example"><ChevronLeft size={19} aria-hidden /></button>
              <span className={s.count}>Example {index + 1} of {examples.length}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next example"><ChevronRight size={19} aria-hidden /></button>
            </div>
            <a className={s.calloutBody} href="#forecast-example" onClick={() => rememberExample(example)}
              aria-live="polite" aria-atomic="true">
              <span className={s.pin} aria-hidden="true"><i /></span>
              <span className={s.marketLine}>
                <MarketMark slug={example.slug} />
                <b>{example.market}</b>
                <span>Illustrative scenario</span>
              </span>
              <strong data-long={example.title.length > 23}>{example.title}</strong>
              <span className={s.facts}>
                <span>Look up<b>Past awards</b></span>
                <span>Review<b>{example.review}</b></span>
              </span>
              <span className={s.cardFooter}>
                <span>Not a live forecast</span>
                <span className={s.cardAction}>Explore example <ArrowDown size={16} aria-hidden /></span>
              </span>
            </a>
          </div>
        </div>
      </section>
      <CookieDesk slot="below" />
      <PortalStrip />
      <ProductExamples example={example} choose={choose} />
    </>
  );
}

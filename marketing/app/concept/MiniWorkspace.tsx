"use client";

import { walkthroughCta } from "../../lib/bookingMode";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight, Bell, BriefcaseBusiness, Building2, ChartNoAxesColumn, FileText,
  LayoutDashboard, Maximize2, Radar, Search, SlidersHorizontal, Target,
  X, ZoomIn, ZoomOut,
} from "lucide-react";
import s from "./MiniWorkspace.module.css";
import home from "./Opening.module.css";

// Coordinates are pixels in the original local captures. Account chrome and selected
// identifiers and metrics are hidden in the source files. The product content keeps its ratio.
const captures = {
  panorama: {
    size: [2880, 1558, 484, 110],
    alt: "Civant Panorama showing upcoming opportunities, active bids and a tracking summary.",
    guide: "Explore upcoming opportunities and active bids.",
  },
  "forecast-pipeline": {
    size: [1352, 760, 242, 57],
    alt: "Forecast pipeline with monthly estimates and a list of expected tender windows.",
    guide: "Explore how the forecast list shows estimated windows in a historical sample.",
  },
  "forecast-validation": {
    size: [1352, 680, 242, 60],
    alt: "Forecast overview with scope filters and validation measures. Sample rates are hidden.",
    guide: "Check past forecasts against published notices.",
  },
  "finder-filters": {
    size: [2876, 1436, 484, 113],
    alt: "Finder with a sample search for IT services in Ireland and a university buyer.",
    guide: "Search opens a separate sample.",
  },
  "finder-results": {
    size: [2880, 1554, 484, 105],
    alt: "Sample Finder results with tender titles, the buyer, publication dates and sources.",
    guide: "Separate sample with different filters.",
  },
  competitors: {
    size: [2880, 1552, 484, 104],
    alt: "One supplier’s contract value, buyer relationships and renewal windows in Competitors.",
    guide: "See where a supplier wins work and when contracts expire.",
  },
  buyers: {
    size: [1230, 689, 241, 57],
    alt: "Buyers directory for Ireland with buyer names, forecast windows and activity.",
    guide: "Find the public bodies that buy what you sell.",
  },
  alerts: {
    size: [2690, 1342, 482, 114],
    alt: "Alerts screen with saved tender criteria and the recent matches area.",
    guide: "Get notified when a matching tender appears.",
  },
  bids: {
    size: [1352, 692, 242, 60],
    alt: "Bids showing the status of active and submitted tenders.",
    guide: "Follow each bid from submission to outcome.",
  },
  reports: {
    size: [1352, 692, 242, 57],
    alt: "Report options for country, time window, buyers and competitors.",
    guide: "Choose the market and insights to share with your team.",
  },
} as const;
export type Capture = keyof typeof captures;
const menu = [
  { title: "Panorama", icon: LayoutDashboard, page: "panorama" },
  { title: "Forecast", icon: ChartNoAxesColumn, page: "forecast-pipeline" },
  { title: "Finder", icon: Search, page: "finder-filters" },
  { title: "Competitors", icon: Target, page: "competitors" },
  { title: "Buyers", icon: Building2, page: "buyers" },
  { title: "Alerts", icon: Bell, page: "alerts" },
  { title: "Bids", icon: BriefcaseBusiness, page: "bids" },
  { title: "Reports", icon: FileText, page: "reports" },
] as const;

type Spot = { name: string; to: Capture; rect: [number, number, number, number] };
const hotspots: Partial<Record<Capture, Spot[]>> = {
  panorama: [
    { name: "Explore forecast pipeline", to: "forecast-pipeline", rect: [1771, 762, 342, 62] },
  ],
  "finder-filters": [
    { name: "Search", to: "finder-results", rect: [2292, 509, 228, 82] },
    { name: "Search sample notices", to: "finder-results", rect: [2330, 1207, 136, 65] },
  ],
  buyers: [
    { name: "Open Finder", to: "finder-filters", rect: [1080, 122, 118, 42] },
  ],
};
const toolbar: Partial<Record<Capture, { name: string; to: Capture; icon: typeof Radar }>> = {
  panorama: { name: "Try Finder", to: "finder-filters", icon: Search },
  "finder-filters": { name: "Sample results", to: "finder-results", icon: Search },
  "finder-results": { name: "Filters", to: "finder-filters", icon: SlidersHorizontal },
  "forecast-pipeline": { name: "Overview", to: "forecast-validation", icon: Radar },
  "forecast-validation": { name: "Pipeline", to: "forecast-pipeline", icon: ChartNoAxesColumn },
};
function menuPage(page: Capture) {
  if (page === "finder-results") return "finder-filters";
  if (page === "forecast-validation") return "forecast-pipeline";
  return page;
}

function AppScreen({ page, change, enlarge }: {
  page: Capture; change: (page: Capture) => void; enlarge?: () => void;
}) {
  const { size, alt } = captures[page];
  const [width, height, x, y] = size;
  const dx = width - x;
  const dy = height - y;
  const pctX = (v: number) => 100 * v / dx + "%";
  const pctY = (v: number) => 100 * v / dy + "%";
  const imageStyle: CSSProperties = {
    left: pctX(-x), top: pctY(-y), width: pctX(width), height: pctY(height),
  };
  return (
    <div className={s.capture} style={{ aspectRatio: dx + " / " + dy }} key={page}>
      <Image src={"/screenshots/" + page + ".webp"} alt={alt} width={width} height={height}
        unoptimized draggable={false} style={imageStyle} />
      {enlarge && <button type="button" className={s.enlarge} aria-label="Enlarge screenshot" onClick={enlarge} />}
      {hotspots[page]?.map(({ name, to, rect: [left, top, w, h] }) => (
        <button type="button" className={s.hotspot} data-target={to} key={name} onClick={() => change(to)}
          aria-label={name} title={name}
          aria-description={to === "finder-results" ? "Opens a separate example with different filters." : undefined}
          style={{
            left: pctX(left + w / 2 - x), top: pctY(top + h / 2 - y), width: pctX(w), height: pctY(h),
          }} />
      ))}
    </div>
  );
}

type PreviewProps = {
  start?: Capture;
  layout?: "home" | "feature" | "compact";
};

export function MiniWorkspace({ start = "panorama", layout = "home" }: PreviewProps = {}) {
  const [page, setPage] = useState<Capture>(start);
  const isHome = layout === "home";
  const currentFeature = menu.find(item => item.page === menuPage(page))?.title;
  const [expanded, setExpanded] = useState(false);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const expand = useRef<HTMLButtonElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const extra = toolbar[page];

  useEffect(() => {
    if (!expanded) return;
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [expanded]);

  function open() {
    setZoom(false);
    setExpanded(true);
  }
  function change(next: Capture, fromImage = false) {
    setPage(next);
    setZoom(false);
    if (viewport.current) viewport.current.scrollTo(0, 0);
    if (fromImage) requestAnimationFrame(() => {
      const current = controls.current ?? inner.current?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
      current?.focus({ preventScroll: true });
    });
  }

  function workspace(large: boolean) {
    const active = large === expanded;
    const compact = !large && layout === "compact";
    return (
      <div className={s.workspace} role="group" aria-label="Interactive Civant workspace" data-large={large} data-screen={page}
        ref={active ? inner : undefined}>
        <div className={s.top}>
          <Image className={s.logo} src="/civant-logo.png" alt="Civant" width={94} height={35} />
          {compact && <span className={s.featureTitle} aria-live="polite">{page === "finder-results" ? "Sample" : currentFeature}</span>}
          <span className={s.tag}>Recorded samples</span>
          {large && <button type="button" onClick={() => { setZoom(!zoom); viewport.current?.scrollTo(0, 0); }}
            className={s.expand} aria-label={zoom ? "Fit to screen" : "Zoom in"}>
              {zoom ? <ZoomOut size={16} aria-hidden /> : <ZoomIn size={17} aria-hidden />}
              <span>{zoom ? "Fit" : "Zoom in"}</span>
          </button>}
          <button type="button" ref={large ? undefined : expand} className={s.expand}
            onClick={() => large ? dialog.current?.close() : open()}
            aria-label={large ? "Close expanded demo" : "Expand demo"}>
            {large ? <X size={19} aria-hidden /> : <Maximize2 size={16} aria-hidden />}
            <span>{large ? "Close" : "Expand"}</span>
          </button>
        </div>
        {!compact && <div className={s.rail} role="group" aria-label="Explore features">
          {menu.map(({ page: target, title, icon: Icon }) =>
            <button type="button" key={title} aria-pressed={menuPage(page) === target} onClick={() => change(target)}>
              <Icon size={18} strokeWidth={1.7} aria-hidden />{title}
            </button>
          )}
        </div>}
        {(!compact || extra) && <div className={s.guide}>
          {!compact && <span role="status">{captures[page].guide}</span>}
          {extra && <button type="button" ref={active ? controls : undefined} onClick={() => change(extra.to)}>
            <extra.icon size={15} aria-hidden />{extra.name}
          </button>}
        </div>}
        <div className={s.stage} ref={active ? viewport : undefined} data-zoom={large && zoom}
          tabIndex={large && zoom ? 0 : undefined} role="region" aria-label="Civant screenshot">
          <div className={s.sheet}>
            <AppScreen page={page} change={next => change(next, true)} enlarge={large ? undefined : open} />
          </div>
        </div>
        {large && <Link className={s.inside} href="/walkthrough/">{walkthroughCta} <ArrowRight size={17} aria-hidden /></Link>}
      </div>
    );
  }
  return (
    <div className={isHome ? s.panel : s.preview} data-layout={layout}>
      {isHome && <h2 className={s.heading} id="workspace-title">See Civant <em>in action.</em></h2>}
      {workspace(false)}
      {isHome && <Link href="/walkthrough/" className={`${home.primary} ${s.walkthrough}`}>
        {walkthroughCta} <ArrowRight size={17} aria-hidden />
      </Link>}
      <dialog ref={dialog} className={s.dialog} aria-label="Expanded Civant demo" onClose={() => {
        setExpanded(false);
        setZoom(false);
        expand.current?.focus({ preventScroll: true });
      }}>
        {expanded && workspace(true)}
      </dialog>
    </div>
  );
}

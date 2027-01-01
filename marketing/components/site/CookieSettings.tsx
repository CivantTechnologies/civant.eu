"use client";

import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import {
  clearTestMeasurement, consentKey, decodeChoice, encodeChoice, essentials, maxAge,
  readChoice, testMeasurementEnabled, type Choices,
} from "../../lib/consent";
import { DeskArt, Signal } from "./CookieDeskArt";
import s from "./CookieSettings.module.css";
import desk from "./SignalDesk.module.css";

type Handler = {
  show: boolean;
  ready: boolean;
  raw: string | null;
  open: (trigger: HTMLButtonElement) => void;
  save: (choices: Choices) => void;
  dismiss: () => void;
};

const Settings = createContext<Handler | null>(null);
const changed = "civant:cookie-choice";

function subscribe(update: () => void) {
  let timer: number | undefined;
  function refresh() {
    window.clearTimeout(timer);
    try {
      const raw = localStorage.getItem(consentKey);
      const current = decodeChoice(raw);
      if (raw !== null && !current && localStorage.getItem(consentKey) === raw) localStorage.removeItem(consentKey);
      if (current) {
        const remaining = current.savedAt + maxAge - Date.now();
        timer = window.setTimeout(refresh, Math.min(2_000_000_000, Math.max(1, remaining)));
      }
    } catch { /* Reads fail closed. No unrelated data is removed. */ }
    testMeasurementEnabled();
    update();
  }
  function storage(event: StorageEvent) {
    if (event.key === consentKey || event.key === null) refresh();
  }
  refresh();
  window.addEventListener(changed, refresh);
  window.addEventListener("storage", storage);
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener(changed, refresh);
    window.removeEventListener("storage", storage);
    window.removeEventListener("pageshow", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

export function CookieProvider({children}: {children: ReactNode}) {
  const snapshot = useSyncExternalStore(subscribe, readChoice, () => undefined);
  const raw = snapshot ?? null;
  const [dismissed, setDismissed] = useState(false);
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState(false);
  const [failed, setFailed] = useState(false);
  const path = usePathname();
  const opener = useRef<HTMLElement | null>(null);
  const settings = useRef<HTMLDialogElement>(null);

  function open(trigger: HTMLButtonElement) {
    opener.current = trigger;
    setNotice("");
    setEditing(true);
  }

  useEffect(() => {
    const panel = settings.current;
    if (!editing || !panel) return;
    panel.showModal();
    return () => { panel.close(); };
  }, [editing, path]);

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(""), 3800);
    return () => window.clearTimeout(id);
  }, [notice]);

  function close() {
    // Release native modal inertness before returning keyboard focus to the trigger.
    settings.current?.close();
    setEditing(false);
    if (opener.current?.isConnected) opener.current.focus({ preventScroll: true });
  }
  function save(choices: Choices) {
    const value = encodeChoice(choices);
    clearTestMeasurement();
    try {
      if (readChoice() !== raw && (choices.analytics || choices.advertising)) {
        window.dispatchEvent(new Event(changed));
        return;
      }
      localStorage.setItem(consentKey, value);
      if (readChoice() !== value) throw Error("No saved choice");
      setFailed(false);
      setDismissed(false);
      setNotice(choices.analytics || choices.advertising ? "Cookie preferences saved." : "Only essential storage is on.");
    } catch {
      try { localStorage.removeItem(consentKey); } catch { /* No test opt-in survives a failed write. */ }
      setFailed(true);
      setDismissed(true);
    }
    window.dispatchEvent(new Event(changed));
    if (editing) close();
  }
  const ready = snapshot !== undefined;
  const show = ready && !raw && !dismissed;
  return <Settings.Provider value={{ ready, raw, show, open, save, dismiss: () => setDismissed(true) }}>
    {children}
    <div role="status" className={s.notice}>{notice}</div>
    {failed && !editing && <div className={s.failure} role="alert">
      <span>We couldn’t save your choice. Optional tools stay off. Check your browser’s storage settings.</span>
      <button type="button" onClick={()=>setFailed(false)} aria-label="Dismiss message"><X aria-hidden size={18}/></button>
    </div>}
    {editing && <dialog ref={settings} className={s.panel} aria-labelledby="cookie-title"
      aria-describedby="cookie-intro" onCancel={event=>{event.preventDefault();close();}}>
      <div className={s.panelHead}>
        <h2 id="cookie-title"><Signal />Cookie settings</h2>
        <button type="button" className={s.close} aria-label="Close settings without saving" onClick={close}>
          <X size={21} aria-hidden />
        </button>
      </div>
      <PreferenceForm key={raw ?? "unset"} raw={raw} save={save} close={close}/>
    </dialog>}
  </Settings.Provider>;
}

export function useConsentRecord() {
  return useContext(Settings)?.raw ?? null;
}

export function CookieSettingsLink() {
  const context = useContext(Settings);
  if (!context?.ready) return null;
  return <button type="button" aria-haspopup="dialog" className={s.link} onClick={event => context.open(event.currentTarget)}>Cookie settings</button>;
}

const narrow = "(max-width: 780px)";
function onResize(update: () => void) {
  const media = window.matchMedia(narrow);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function CookieDesk({slot = "default"}: {slot?: "default" | "intro" | "below"}) {
  const compact = useSyncExternalStore(onResize, () => window.matchMedia(narrow).matches, () => false);
  const context = useContext(Settings);
  if (context && !context.ready && slot !== "default") {
    return <div aria-hidden="true" data-desk-reserve={slot} className={desk.reserve} />;
  }
  if (!context?.show || (slot==="intro"&&!compact) || (slot==="below"&&compact)) return null;
  return <section className={desk.dock} data-placement={slot} aria-label="Cookie choices" aria-describedby="cookie-purpose">
    <div className={desk.bounds}>
      <div className={desk.copy}>
        <div className={desk.eyebrow}><Signal />Cookie choices</div>
        <h2>Your privacy. <em>Your call.</em></h2>
        <p id="cookie-purpose">We remember your choices. Analytics and advertising are optional and currently off.</p>
      </div>
      <div className={desk.choices}>
        <button type="button" onClick={()=>context.save({analytics:true, advertising:true})}>
          <DeskArt kind="complete" /><span>Accept all</span>
        </button>
        <button type="button" onClick={()=>context.save(essentials)}>
          <DeskArt kind="essential" /><span>Reject optional</span>
        </button>
        <button type="button" aria-haspopup="dialog" onClick={event => context.open(event.currentTarget)}>
          <DeskArt kind="custom" /><span>Customise</span>
        </button>
      </div>
      <button type="button" className={desk.close} aria-label="Close without choosing. Optional storage stays off" onClick={context.dismiss}>
        <svg width="20" height="20" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round"><path d="m5 5 10 10M5 15 15 5"/></svg>
      </button>
      <div className={desk.local}>
        Tracking off <span aria-hidden="true">·</span>
        <a href="/legal/privacy/#cookies">Cookie policy</a>
      </div>
    </div>
  </section>;
}

type FormProps = { raw: string | null; save: Handler["save"]; close: () => void };

function PreferenceForm({raw, save, close}: FormProps) {
  const [draft,setDraft] = useState<Choices>(()=>decodeChoice(raw) ?? essentials);
  return <>
    <div className={s.body} role="group" aria-label="Storage preferences" tabIndex={0}>
      <p id="cookie-intro">Choose either, both or neither. No analytics or advertising services are connected.</p>
      <div className={s.item}>
        <div><h3>Essential</h3><p>Remember your preferences and keep your calculator inputs in this tab.</p></div>
        <strong className={s.always}>Always on</strong>
      </div>
      {(["analytics", "advertising"] as const).map(key =>
        <label className={s.item} key={key}>
          <span>
            <strong id={"label-"+key}>{key==="analytics"?"Analytics":"Advertising"}</strong>
            <span id={"about-"+key}>{key==="analytics"?"See which pages people visit and which lead to enquiries.":"See which ads lead to enquiries. No personalised ads."}</span>
          </span>
          <span className={s.switch}>
            <input type="checkbox" role="switch" checked={draft[key]} aria-labelledby={"label-"+key}
              aria-describedby={"about-"+key} onChange={event=>setDraft({...draft,[key]:event.target.checked})}/>
            <span aria-hidden="true">{draft[key]?"On":"Off"}</span><i aria-hidden="true"/>
          </span>
        </label>
      )}
      <p className={s.retention}>Civant remembers your choice in this browser for 180 days. Change or withdraw it in <b>Cookie settings</b> in the footer.</p>
      <details className={s.more}>
        <summary>What’s stored on this device?</summary>
        <p>We use first-party local storage for your choices and the date. We stop using the record after 180 days and remove it when you next visit. We’ll ask again before connecting new services.</p>
        <p>This tab can remember the example you select and your calculator inputs.</p>
        <a href="/legal/privacy/#cookies" onClick={close}>Read the privacy policy</a>
      </details>
    </div>
    <div className={s.panelActions}>
      <button type="button" onClick={()=>save(essentials)}>Reject optional</button>
      <button type="button" onClick={()=>save(draft)}>Save choices</button>
    </div>
  </>;
}

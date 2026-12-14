"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./ProductShots.module.css";

const screenshots = [
  {
    label: "Forecast",
    src: "/screenshots/forecast-pipeline.png",
    width: 1352,
    height: 760,
    alt: "Civant Forecast showing estimated opportunities by month and buyer forecast windows, with historical data.",
  },
  {
    label: "Buyers",
    src: "/screenshots/buyers.png",
    width: 1230,
    height: 689,
    alt: "Civant Buyers directory filtered to Ireland, with public-sector accounts, forecast windows and tracking controls, showing historical data.",
  },
] as const;

export function ProductShots() {
  const instanceId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let destination: number;

    switch (event.key) {
      case "ArrowLeft":
        destination = (index + screenshots.length - 1) % screenshots.length;
        break;
      case "ArrowRight":
        destination = (index + 1) % screenshots.length;
        break;
      case "Home":
        destination = 0;
        break;
      case "End":
        destination = screenshots.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(destination);
    tabRefs.current[destination]?.focus();
  }

  return (
    <figure className={styles.viewer} aria-label="Inside Civant">
      <div className={styles.frame}>
        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="Product screenshots" aria-orientation="horizontal">
            {screenshots.map((screenshot, index) => (
              <button
                key={screenshot.label}
                ref={(element) => { tabRefs.current[index] = element; }}
                type="button"
                role="tab"
                id={`${instanceId}-tab-${index}`}
                aria-controls={`${instanceId}-panel-${index}`}
                aria-selected={activeIndex === index}
                tabIndex={activeIndex === index ? 0 : -1}
                className={styles.tab}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {screenshot.label}
              </button>
            ))}
          </div>
          <span className={styles.viewHint} aria-hidden="true">Click to enlarge</span>
        </div>

        {screenshots.map((screenshot, index) => (
          <div
            key={screenshot.label}
            role="tabpanel"
            id={`${instanceId}-panel-${index}`}
            aria-labelledby={`${instanceId}-tab-${index}`}
            className={styles.panel}
            hidden={activeIndex !== index}
          >
            <a
              href={screenshot.src}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.imageLink}
              aria-label={`Open the full ${screenshot.label} product screenshot in a new tab`}
            >
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                width={screenshot.width}
                height={screenshot.height}
                sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1100px) 55vw, 650px"
                className={styles.image}
              />
              <span className={styles.expandIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        ))}
      </div>
      <figcaption className={styles.caption}>Product screenshots with historical data.</figcaption>
    </figure>
  );
}

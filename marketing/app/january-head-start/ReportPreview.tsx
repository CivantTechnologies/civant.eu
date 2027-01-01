"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { sessions } from "./sessions";
import styles from "./ReportPreview.module.css";

function ArrowIcon({ previous = false }: { previous?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d={previous ? "M20 12H4m6-6-6 6 6 6" : "M4 12h16m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ReportPreview() {
  const instanceId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const pageRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const headingId = `${instanceId}-heading`;
  const pageId = `${instanceId}-page`;
  const hintId = `${instanceId}-hint`;
  const session = sessions[activeIndex];
  const nextIndex = (activeIndex + 1) % sessions.length;

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let destination: number;

    switch (event.key) {
      case "ArrowLeft":
        destination = (activeIndex + sessions.length - 1) % sessions.length;
        break;
      case "ArrowRight":
        destination = nextIndex;
        break;
      case "Home":
        destination = 0;
        break;
      case "End":
        destination = sessions.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(destination);
    if ((event.target as HTMLElement).hasAttribute("data-session-page")) {
      pageRefs.current[destination]?.focus();
    }
  }

  return (
    <section id="inside-brief" className={styles.section} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.previewGrid}>
          <div className={styles.copy}>
            <h2 id={headingId} className={styles.title}>
              Three working sessions tailored to your business.
            </h2>
            <p className={styles.intro}>
              We’ll work with your team using your own products, services and target market, so you can start applying Civant’s intelligence from your first session.
            </p>
            <p className={styles.duration}>Three 30-minute online sessions with Civant’s founder.</p>
            <p id={hintId} className={styles.turnHint}>
              <span aria-hidden="true"><ArrowIcon /></span>
              Select a session to explore what we’ll cover.
            </p>
            <ol className={styles.sessionList}>
              {sessions.map((item, index) => (
                <li key={item.number}>
                  <button
                    type="button"
                    className={styles.sessionChoice}
                    aria-pressed={index === activeIndex}
                    aria-controls={pageId}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span aria-hidden="true">{item.number}</span>
                    <span>{item.title}</span>
                    <ArrowIcon />
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.visual} onKeyDown={handleKeyDown}>
            <div className={styles.orbit} aria-hidden="true" />
            <div className={styles.reportStack}>
              <div className={styles.backSheetTwo} aria-hidden="true" />
              <div className={styles.backSheetOne} aria-hidden="true" />
              <article id={pageId} className={styles.paper} aria-labelledby={`${instanceId}-page-title-${activeIndex}`}>
                <div className={styles.masthead}>
                  <Image
                    src="/civant-logo.png"
                    alt="Civant"
                    width={384}
                    height={139}
                    className={styles.logo}
                    sizes="104px"
                  />
                  <span className={styles.guideLabel}>Session content guide</span>
                </div>

                <div className={styles.paperBody}>
                  {sessions.map((item, index) => (
                    <div
                      key={item.number}
                      className={styles.pageContent}
                      data-active={index === activeIndex}
                      aria-hidden={index !== activeIndex}
                    >
                      <div className={styles.pageHeading}>
                        <p className={styles.documentLabel}>SESSION {item.number} · {item.tools}</p>
                        <h3 id={`${instanceId}-page-title-${index}`} className={styles.paperTitle}>{item.title}</h3>
                        <p className={styles.pageDescription}>{item.description}</p>
                      </div>
                      <ul className={styles.rows}>
                        {item.bullets.map((bullet, bulletIndex) => (
                          <li key={bullet} className={styles.row}>
                            <span className={styles.rowNumber} aria-hidden="true">0{bulletIndex + 1}</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className={styles.documentFooter} aria-hidden="true">
                        <span>January Head Start</span>
                        <span>{item.number} / 03</span>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className={styles.turnPage}
                  aria-label={`Turn to session ${nextIndex + 1}: ${sessions[nextIndex].title}`}
                  aria-describedby={hintId}
                  aria-controls={pageId}
                  onClick={() => setActiveIndex(nextIndex)}
                >
                  <span className={styles.cornerArrow}><ArrowIcon /></span>
                </button>
              </article>
            </div>

            <div className={styles.navigation} role="group" aria-label="Session guide navigation">
              <button
                type="button"
                className={styles.directionButton}
                aria-label="Previous session"
                aria-controls={pageId}
                onClick={() => setActiveIndex((activeIndex + sessions.length - 1) % sessions.length)}
              >
                <ArrowIcon previous />
                <span>Previous</span>
              </button>
              <div className={styles.pageSelectors} role="group" aria-label="Choose a session">
                {sessions.map((item, index) => (
                  <button
                    key={item.number}
                    ref={(element) => { pageRefs.current[index] = element; }}
                    type="button"
                    data-session-page
                    className={styles.pageSelector}
                    aria-label={`Session ${item.number}: ${item.title}`}
                    aria-pressed={index === activeIndex}
                    aria-controls={pageId}
                    onClick={() => setActiveIndex(index)}
                  >
                    {item.number}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={styles.directionButton}
                aria-label="Next session"
                aria-controls={pageId}
                onClick={() => setActiveIndex(nextIndex)}
              >
                <span>Next</span>
                <ArrowIcon />
              </button>
            </div>
            <p className={styles.srOnly} role="status" aria-live="polite" aria-atomic="true">
              Session {activeIndex + 1} of {sessions.length}: {session.title}. {session.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

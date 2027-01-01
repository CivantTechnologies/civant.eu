import Image from "next/image";
import styles from "./Recognition.module.css";

const publications = [
  {
    title: "AV News",
    logo: { src: "/logos/av-news.png", width: 287, height: 70, style: styles.news },
    href: "https://issuu.com/avnewsemea/docs/av_news_november_2026",
    detail: "November 2026, page 7",
    action: "Read the November 2026 issue, page 7",
  },
  {
    title: "AV Magazine",
    logo: { src: "/logos/av-magazine.png", width: 1017, height: 712, style: styles.magazine },
    href: "https://www.avinteractive.com/territories-news/uki/public-sector-contract-research-firm-is-funding-award-finalist-15-10-2026/",
    detail: "15 October 2026",
    action: "Read the article",
  },
  {
    title: "Pan-European IT Reseller",
    logo: { src: "/logos/pan-european-it-reseller.png", width: 1426, height: 190, style: styles.reseller },
    href: "https://pitreu.com/civant-named-seedcorn-regional-finalist-for-european-procurement-intelligence-platform/",
    detail: "13 October 2026",
    action: "Read the announcement",
  },
];

const recognition = {
  title: "InterTradeIreland Seedcorn",
  logo: { src: "/images/press/seedcorn-regional-finalist-2026-stamp.png", width: 720, height: 720, style: styles.badge },
  href: "https://intertradeireland.com/funding/seedcorn/regional-finals",
  detail: "2026 regional finalist",
  action: "See the regional finalists",
};

// The protected visual export shows source credits without outbound actions.
const externalLinks = true;

function Credit({ item }: { item: typeof recognition }) {
  const { title, detail, action, href, logo } = item;
  const content = (
    <>
      <strong className={styles.title}>
        <Image src={logo.src} width={logo.width} height={logo.height}
          alt={title} className={logo.style} unoptimized />
      </strong>{" "}
      <span className={styles.description}>{detail}</span>
    </>
  );

  return externalLinks ? (
    <a className={styles.item} href={href} target="_blank" rel="noopener noreferrer"
      aria-label={`${title}. ${detail}. ${action} (opens in a new tab)`}>
      {content}
    </a>
  ) : (
    <div className={styles.item}>{content}</div>
  );
}

export function Recognition({ campaign = false }: { campaign?: boolean }) {
  return (
    <div className={campaign ? styles.campaign : styles.band}>
      <div>
        <h2 id="press-title" className={styles.label}>In the press</h2>
        <ul className={styles.sources} aria-labelledby="press-title" role="list">
          {publications.map((item) => (
            <li key={item.href}><Credit item={item} /></li>
          ))}
        </ul>
      </div>
      <div className={styles.recognition}>
        <h2 id="recognition-title" className={styles.label}>Recognition</h2>
        <Credit item={recognition} />
      </div>
    </div>
  );
}

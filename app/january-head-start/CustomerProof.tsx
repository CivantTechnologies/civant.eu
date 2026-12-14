import Image from "next/image";
import styles from "./CustomerProof.module.css";

const customerQuotes = [
  {
    company: "Mobie",
    logo: "/logos/mobie-logo-white.png",
    quote: "It lets us build the right buyer relationships months before the tender.",
    person: "Jukka Sormunen",
    attribution: "RDI Director, Mobie · Civant advisor",
  },
  {
    company: "UbiCast",
    logo: "/logos/ubicast-logo-white.png",
    quote: "…greatly simplifies the process of sorting and prioritizing tenders…",
    person: "Camille Heitz",
    attribution: "UbiCast",
  },
  {
    company: "ASEM Solutions",
    logo: "/logos/asem-solutions.svg",
    quote: "It is quickly becoming a great way for us to find opportunities to share with our resellers.",
    person: "Wim Barbaix",
    attribution: "ASEM Solutions",
  },
] as const;

export function CustomerProof() {
  return (
    <section className={styles.proof} aria-label="Customer perspectives on Civant">
      <div className={styles.container}>
        <p className={styles.eyebrow}>CUSTOMER PERSPECTIVES</p>
        <div className={styles.cards}>
          {customerQuotes.map((customer) => (
            <figure key={customer.company} className={styles.card}>
              <div className={styles.brand}>
                <Image
                  src={customer.logo}
                  width={210}
                  height={customer.company === "ASEM Solutions" ? 68 : 55}
                  alt={customer.company}
                  className={customer.company === "ASEM Solutions" ? styles.asemLogo : undefined}
                />
              </div>
              <blockquote className={styles.quote}>
                <p>“{customer.quote}”</p>
              </blockquote>
              <figcaption className={styles.attribution}>
                {customer.person}
                <span>{customer.attribution}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

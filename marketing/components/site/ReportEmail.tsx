import styles from "./ReportEmail.module.css";

export function ReportEmail({ subject }: { subject: string }) {
  // Callers supply only public, editorial text. Visitors compose their own message.
  return (
    <div className={styles.actions}>
      <a
        className={styles.email}
        href={`mailto:hello@civant.eu?subject=${encodeURIComponent(subject)}`}
      >
        hello@civant.eu
      </a>
      <p>Opens your email app. Review and send your message there.</p>
      <a className={styles.privacy} href="/legal/privacy/">Privacy policy</a>
    </div>
  );
}

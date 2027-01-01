import { walkthroughCta } from "../../lib/bookingMode";
import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ArticleHeroVisual } from "./ArticleBriefBlocks";
import { ARTICLES } from "../../lib/articles";
import styles from "./ResourceArticle.module.css";
import type { ArticleSource } from "../../lib/articleSources";
import { RelatedArticles } from "./RelatedArticles";
import { RelatedSolution } from "./RelatedSolution";
import { InsightsSignup } from "./InsightsSignup";
import { SchemaScript } from "./SchemaScript";
import { ShareArticleButton } from "./ShareArticleButton";
import { buildArticleSchema, buildFaqSchema } from "../../lib/seo";
import { founder } from "../../lib/company";

export type ResourceArticleSection = {
  id: string;
  title: string;
  content: ReactNode;
};

export type ResourceArticle = {
  path: string;
  byline?: "Civant";
  cover?: { src: string; width: number; height: number; alt: string };
  eyebrow?: string;
  title: string;
  description: string;
  publishedAt: string;
  publishedLabel: string;
  modifiedAt?: string;
  modifiedLabel?: string;
  answer: string;
  intro: ReactNode;
  editorialFigure?: ReactNode;
  visual?: {
    src: string;
    alt: string;
    caption?: string;
    tone?: "intelligence" | "preparation";
    reliefMark?: boolean;
  };
  takeaways: Array<{
    label: string;
    text: string;
  }>;
  sections: ResourceArticleSection[];
  civantView?: {
    eyebrow?: string;
    title: string;
    content: ReactNode;
  };
  action: {
    eyebrow: string;
    title: string;
    body?: string;
    primaryHref: string;
    primaryLabel: string;
    secondaryHref?: string;
    secondaryLabel?: string;
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  sources?: ArticleSource[];
  relatedSolution?: {
    solutionSlug: string;
    linkLabel: string;
    children: ReactNode;
  };
};

export function ResourceArticleTemplate({ article }: { article: ResourceArticle }) {
  const schema = [
    ...buildArticleSchema({
      title: article.title,
      description: article.description,
      path: article.path,
      datePublished: article.publishedAt,
      dateModified: article.modifiedAt,
      citations: article.sources,
      byline: article.byline,
    }),
    buildFaqSchema(article.faqs),
  ];

  const topic = ARTICLES.find(item => item.href === article.path)?.pillar || article.eyebrow;
  const { action, visual, sources, relatedSolution, civantView } = article;
  const contents = (
    <ol>
      {article.sections.map(({ id, title }) => (
        <li key={id}><a href={`#${id}`}>{title}</a></li>
      ))}
    </ol>
  );

  return (
    <article className={styles.guide}>
      <header className={styles.head}>
        <div className={styles.wrap} data-cover={article.cover ? "photo" : undefined}>
          <div className={styles.topic}>
            <Link href="/resources/">Resources</Link>
            {topic && topic !== "Resources" && <><ChevronRight size={14} aria-hidden />{topic}</>}
          </div>
          <h1>{article.title}</h1>
          <div className={styles.meta}>
            {article.byline ? (
              <Link href="/company/" className={styles.author}>{article.byline}</Link>
            ) : (
              <Link href={founder.profilePath} className={styles.author}>{founder.name}</Link>
            )}
            <div className={styles.dates}>
              <time dateTime={article.publishedAt}>{article.publishedLabel}</time>{" "}
              {article.modifiedLabel && article.modifiedLabel !== article.publishedLabel && (
                <time dateTime={article.modifiedAt}>Updated {article.modifiedLabel}</time>
              )}
            </div>
            <ShareArticleButton title={article.title} path={article.path} />
          </div>
          {article.cover && (
            <Image className={styles.cover} src={article.cover.src} alt={article.cover.alt}
              width={article.cover.width} height={article.cover.height} priority />
          )}
        </div>
      </header>

      <div className={styles.paper}>
        <div className={`${styles.wrap} ${styles.reading}`}>
          <nav className={styles.index} aria-label="Article sections">
            <div className={styles.desktopIndex}>
              <p>In this article</p>
              {contents}
            </div>
            <details className={styles.mobileIndex}>
              <summary>In this article</summary>
              {contents}
            </details>
          </nav>
          <div className={styles.prose}>
            <p className={styles.lead}>{article.answer}</p>
            {article.editorialFigure}
            {visual && <ArticleHeroVisual {...visual} />}
            {article.intro}

            <details className={styles.takeaways}>
              <summary>Key takeaways</summary>
              <dl>{article.takeaways.map(item => (
                <div key={item.label}><dt>{item.label}</dt><dd>{item.text}</dd></div>
              ))}</dl>
            </details>
            {article.sections.map(section => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2 id={section.id}>{section.title}</h2>
                {section.content}
              </section>
            ))}
            {civantView && (
              <aside className={styles.perspective}>
                <p>{civantView.eyebrow || "Civant’s view"}</p>
                <h2>{civantView.title}</h2>
                <div>{civantView.content}</div>
              </aside>
            )}
            {sources && sources.length > 0 && (
              <details id="article-sources-heading" className={styles.sources}>
                <summary>Sources and further reading</summary>
                <ul>
                  {sources.map(item => (
                    <li key={item.href}>
                      <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
                      {item.note && <p>{item.note}</p>}
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {article.faqs.length > 0 && (
              <section aria-labelledby="article-faq-heading" className={styles.faq}>
                <h2 id="article-faq-heading">Frequently asked questions</h2>
                {article.faqs.map(item => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </section>
            )}
          </div>
        </div>
      </div>

      <div className={styles.end}>
        <div className={styles.wrap}>
          <aside className={styles.next}>
            <div>
              <h2>{action.title}</h2>
              {action.body && <p>{action.body}</p>}
              <div className={styles.links}>
                <Link href={action.primaryHref}>{action.primaryLabel}</Link>
                {action.secondaryHref && action.secondaryLabel && (
                  <Link href={action.secondaryHref}>{action.secondaryLabel}</Link>
                )}
              </div>
            </div>
            <Link href="/walkthrough/" className={styles.book}>
              {walkthroughCta} <ArrowRight size={17} aria-hidden />
            </Link>
          </aside>
          {relatedSolution && (
            <RelatedSolution solutionSlug={relatedSolution.solutionSlug} linkLabel={relatedSolution.linkLabel}>
              {relatedSolution.children}
            </RelatedSolution>
          )}
          <RelatedArticles currentPath={article.path} />
          <div className={styles.tail}>
            <details>
              <summary>Ask about sector reports</summary>
              <InsightsSignup compact />
            </details>
            <Link href="/resources/">All resources <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </div>
      </div>
      <SchemaScript data={schema} />
    </article>
  );
}

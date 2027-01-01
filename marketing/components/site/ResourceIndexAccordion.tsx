"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, Plus } from "lucide-react";
import s from "../../app/resources/Library.module.css";

type ResourceIndexArticle = {
  href: string;
  title: string;
};

type ResourceIndexCollection = {
  pillar: string;
  id: string;
  question: string;
  description: string;
  articles: ResourceIndexArticle[];
};

function openArchiveGroupFromHash(hash: string) {
  if (!hash) return;
  const id = hash.replace(/^#/, "");
  const target = document.getElementById(id.endsWith("-index") ? id : `${id}-index`);
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
  }
}

export function ResourceIndexAccordion({
  collections,
}: {
  collections: ResourceIndexCollection[];
}) {
  useEffect(() => {
    openArchiveGroupFromHash(window.location.hash);

    function onHashChange() {
      openArchiveGroupFromHash(window.location.hash);
    }

    function onDocumentClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"][href$="-index"]',
      );
      if (!link) return;

      openArchiveGroupFromHash(link.hash);
    }

    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onDocumentClick);

    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onDocumentClick);
    };
  }, []);

  return (
    <div className={s.index}>
      {collections.map(({ pillar, articles, id, question, description }) => (
        <div id={id} key={pillar}>
          <details id={`${id}-index`}>
            <summary>
              <span className={s.topic}>{pillar}</span>
              <strong>{question}</strong>
              <span className={s.count}>{articles.length} guides</span>
              <Plus size={23} aria-hidden />
            </summary>
            <p>{description}</p>
            <ul>
              {articles.map((article) => (
                <li key={article.href}>
                  <Link href={article.href}>{article.title}<ArrowRight size={17} aria-hidden /></Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      ))}
    </div>
  );
}

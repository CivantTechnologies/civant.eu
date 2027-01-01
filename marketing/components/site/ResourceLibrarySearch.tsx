"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import s from "../../app/resources/Library.module.css";

export type ResourceSearchItem = {
  href: string;
  title: string;
  description: string;
  type: "Report" | "Resource" | "Briefing" | "Market";
  category?: string;
  tags?: string[];
  country?: string;
  sector?: string;
  slug?: string;
  searchableText?: string;
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9%]+/g, " ")
    .trim();
}

function uniqueTokens(query: string) {
  return Array.from(new Set(normalize(query).split(" ").filter(Boolean)));
}

function fieldScore(fieldValue: string | undefined, query: string, tokens: string[], weight: number) {
  if (!fieldValue) return 0;

  const field = normalize(fieldValue);
  if (!field) return 0;

  let score = 0;
  if (field === query) score += weight * 4;
  if (query && field.includes(query)) score += weight * 2;

  for (const token of tokens) {
    if (field.includes(token)) score += weight;
  }

  return score;
}

function rankItem(item: ResourceSearchItem, query: string, tokens: string[]) {
  const tagText = item.tags?.join(" ");
  const searchableText = [
    item.searchableText,
    item.title,
    item.description,
    item.type,
    item.category,
    item.country,
    item.sector,
    item.slug,
    tagText,
  ]
    .filter(Boolean)
    .join(" ");

  // A specific period must occur in the record. A general match on
  // "forecast" alone must never pass off an older report as a newer one.
  const text = normalize(searchableText);
  const words = new Set(text.split(" "));
  if (!tokens.every(token => /^(?:20\d{2}|q[1-4])$/.test(token)
    ? words.has(token) : text.includes(token))) return 0;

  let score = 0;
  score += fieldScore(item.title, query, tokens, 18);
  score += fieldScore(tagText, query, tokens, 11);
  score += fieldScore(item.category, query, tokens, 10);
  score += fieldScore(item.description, query, tokens, 7);
  score += fieldScore(item.type, query, tokens, 7);
  score += fieldScore(item.country, query, tokens, 7);
  score += fieldScore(item.sector, query, tokens, 7);
  score += fieldScore(item.slug, query, tokens, 5);
  score += fieldScore(searchableText, query, tokens, 2);

  return score;
}

export function ResourceLibrarySearch({ items }: { items: ResourceSearchItem[] }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const [limit, setLimit] = useState(7);
  const trimmedQuery = query.trim();

  const results = useMemo(() => {
    const normalizedQuery = normalize(trimmedQuery);
    if (!normalizedQuery) return [];

    const tokens = uniqueTokens(normalizedQuery);
    return items
      .map((item) => ({
        ...item,
        score: rankItem(item, normalizedQuery, tokens),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  }, [items, trimmedQuery]);

  return (
    <>
      <div role="search" className={s.search}>
        <label htmlFor="resource-library-search">Search library content</label>
        <div className={s.field}>
          <Search size={20} aria-hidden />
          <input
            id="resource-library-search"
            ref={input}
            type="search"
            maxLength={120}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(7);
            }}
            placeholder="Search guides and reports"
            autoComplete="off"
            aria-controls="library-results"
          />
          {query && (
            <button type="button" onClick={() => {
              setQuery("");
              setLimit(7);
              input.current?.focus();
            }}>Clear</button>
          )}
        </div>
      </div>
      <div id="library-results" className={s.results}>
        <p role="status" className={s.label}>
          {trimmedQuery && (results.length ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "No close matches found")}
        </p>
        {trimmedQuery && (results.length ? (
          <>
            <ol>
              {results.slice(0, limit).map((item, index) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span>
                      <span className={s.label}>
                        {index === 0 && "Closest match · "}{item.category || item.type}
                      </span>
                      <strong>{item.title}</strong>{" "}
                      <span>{item.description}</span>
                    </span>
                    <ArrowRight size={19} aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
            {results.length > limit && (
              <button type="button" onClick={() => setLimit(limit + 7)}>Show more results</button>
            )}
          </>
        ) : (
          <p>Try searching by market, buyer cycle, renewal window, sector, or procurement challenge.</p>
        ))}
      </div>
    </>
  );
}

import { examples, markets, type Example } from "../app/concept/examples";

// Only a choice made by the visitor is carried forward. The initial hero tells a story.
const storageKey = "civant.selectedExample.v4";
export function rememberExample(example: Example) {
  try {
    window.sessionStorage.setItem(storageKey, example.scene);
  } catch {
    // All three pages are usable without browser storage.
  }
}

export function chosenExample() {
  try {
    const scene = window.sessionStorage.getItem(storageKey);
    return examples.find(example => example.scene === scene);
  } catch {
    return undefined;
  }
}

export function readInterest() {
  // Only a country-specific booking link selects a market. Browsing an
  // example can offer a shortcut, but never fills in the booking form.
  const params = new URLSearchParams(location.search);
  const slug = params.get("market");
  const requestedRole = params.get("role") ?? "";
  const role = ["sales", "marketing", "accounts", "technical", "partnerships", "leadership"].includes(requestedRole)
    ? requestedRole : undefined;
  const market = markets.find(item => item.slug === slug)?.market;
  const example = examples.find(item => item.scene === params.get("example")) ?? chosenExample();
  const suggestion = example && (slug === null || market === example.market)
    ? { market: example.market, sector: example.category }
    : undefined;
  return { market, role, example: suggestion && example?.scene, suggestion };
}

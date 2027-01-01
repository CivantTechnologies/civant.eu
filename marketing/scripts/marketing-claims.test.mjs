import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const projectRoot = process.cwd();
const publicSourceRoots = ["app", "components", "lib"];

async function read(relativePath) {
  return readFile(path.join(projectRoot, relativePath), "utf8");
}

async function collectSourceFiles(relativeDirectory) {
  const directory = path.join(projectRoot, relativeDirectory);
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const relativePath = path.join(relativeDirectory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectSourceFiles(relativePath)));
    } else if (/\.(?:ts|tsx|js|jsx|mjs)$/.test(entry.name)) {
      files.push(relativePath);
    }
  }

  return files;
}

test("the canonical Civant definition has one source of truth", async () => {
  const companySource = await read("lib/company.ts");
  const homeSource = await read("app/page.tsx");
  const understandingSource = await read("app/understanding-civant/page.tsx");
  const platformSource = await read("app/platform/page.tsx");
  const solutionsSource = await read("app/solutions/page.tsx");
  const methodologySource = await read("app/methodology/page.tsx");
  const marketsSource = await read("lib/markets.ts");
  const expectedDefinition =
    "Civant helps sales and bid teams spot public contracts that may come up for renewal.";

  assert.match(companySource, new RegExp(expectedDefinition.replaceAll(".", "\\.")));
  assert.match(homeSource, /CIVANT_DEFINITION/);
  assert.match(understandingSource, /answer: CIVANT_DEFINITION/);
  assert.match(
    understandingSource,
    /<p className="text-lead">\{CIVANT_DEFINITION\}<\/p>/,
  );
  assert.match(platformSource, /buildSoftwareApplicationSchema/);
  assert.match(await read("lib/seo.ts"), /description: CIVANT_DEFINITION/);
  assert.match(solutionsSource, /answer: CIVANT_DEFINITION/);
  assert.match(methodologySource, /CIVANT_SHORT_DEFINITION/);
  assert.match(marketsSource, /CIVANT_SHORT_DEFINITION/);
});

test("site-wide timing and identity language stays consistent with the P0 brief", async () => {
  const sourceFiles = (
    await Promise.all([...publicSourceRoots, "scripts"].map((root) => collectSourceFiles(root)))
  ).flat().filter((file) => file !== "scripts/marketing-claims.test.mjs");
  const siteSource = (
    await Promise.all(sourceFiles.map(async (file) => `${file}\n${await read(file)}`))
  ).join("\n");

  assert.doesNotMatch(
    siteSource,
    /\b(?:prepare|preparing|prepared|plan)\s+earlier\b|earlier preparation|ready to prepare/i,
  );

  const legacyDefinitions = [
    "Civant is a procurement forecasting intelligence platform",
    "Civant is a public procurement forecasting intelligence platform",
    "Civant is procurement forecasting software for B2G teams",
    "procurement intelligence platform for European B2G teams",
    "Irish procurement intelligence platform for European public-sector markets",
  ];

  for (const definition of legacyDefinitions) {
    assert.equal(
      siteSource.includes(definition),
      false,
      `Found legacy identity language: ${definition}`,
    );
  }
});

test("market status matches the platform-confirmed coverage snapshot", async () => {
  const marketsSource = await read("lib/markets.ts");
  const factsSource = await read("lib/siteFacts.ts");

  const countries=[...marketsSource.matchAll(/^ {4}country: "([^"]+)"/gm)].map(item=>item[1]);
  assert.deepEqual(countries,["Ireland","United Kingdom","Spain","France","Italy","Finland","Belgium","Germany"]);
  assert.doesNotMatch(marketsSource,/status: "coming"|coming soon/i);
  assert.equal((marketsSource.match(/sourceHref: "https:/g)??[]).length,8);
  assert.equal((marketsSource.match(/period: "[^"]*20[0-9]{2}/g)??[]).length,8);
  assert.match(factsSource, /dateIso: "2026-08-10"/);
});

test("data freshness copy reflects source-specific platform schedules", async () => {
  const pricingSource = await read("lib/pricing.ts");

  assert.match(pricingSource, /Notices, award history and forecast availability vary by market/);
  assert.doesNotMatch(pricingSource, /daily for tender data and weekly for award/);
  assert.doesNotMatch(pricingSource, /real.time updates|guaranteed daily refresh/i);
});

test("programme names and undocumented aggregate validation figures stay out of general marketing source", async () => {
  const sourceFiles = (
    await Promise.all(publicSourceRoots.map((root) => collectSourceFiles(root)))
  ).flat().filter(
    (file) => file !== "lib/press.ts" && !file.startsWith("app/press/"),
  );
  const publicSource = (
    await Promise.all(sourceFiles.map(async (file) => {
      const source = await read(file);
      // The confirmed office address is a location, not a programme endorsement.
      const claimsSource = file === "lib/company.ts"
        ? source.replace(/^ {4}"Unit 26, Regional Development Centre \(RDC\)",$/m, "")
        : source;
      return `${file}\n${claimsSource}`;
    }))
  ).join("\n");

  const blockedClaims = [
    "Enterprise Ireland",
    "New Frontiers",
    "Local Enterprise Office",
    "Regional Development Centre",
    "Seedcorn finalist",
    "90.8%",
    "79K",
    "€1.1tn+",
  ];

  for (const claim of blockedClaims) {
    assert.equal(publicSource.includes(claim), false, `Found blocked public claim: ${claim}`);
  }
});

test("founder authorship resolves to a first-party Civant profile", async () => {
  const seoSource = await read("lib/seo.ts");
  const articleTemplateSource = await read("components/site/ResourceArticleTemplate.tsx");
  const founderPageSource = await read("app/team/david-manrique/page.tsx");

  assert.match(seoSource, /url: `\$\{SITE_URL\}\$\{founder\.profilePath\}`/);
  assert.match(articleTemplateSource, /href=\{founder\.profilePath\}/);
  assert.match(founderPageSource, /buildFounderPersonSchema/);
});

test("the future validation record remains unindexed until evidence is published", async () => {
  const validationPageSource = await read("app/validation/page.tsx");

  assert.match(validationPageSource, /index: false/);
  assert.match(validationPageSource, /follow: false/);
});

test("high-trust pages use product proof instead of synthetic scene imagery", async () => {
  const solutionsSource = await read("app/solutions/page.tsx");
  const useCasesSource = await read("app/use-cases/page.tsx");
  const resourcesSource = await read("app/resources/page.tsx");

  assert.match(solutionsSource, /MiniWorkspace[^>]+start="finder-filters"/);
  assert.doesNotMatch(solutionsSource, /civant-evidence-engine\.webp/);
  assert.match(useCasesSource, /MiniWorkspace[^>]+start="competitors"/);
  assert.doesNotMatch(useCasesSource, /civant-use-cases-boardroom\.webp/);
  assert.match(resourcesSource, /MiniWorkspace[^>]+start="forecast-pipeline"/);
  for (const screen of ["finder-filters","finder-results","buyers","competitors","forecast-pipeline","reports"]) {
    const file=await readFile(path.join(projectRoot,"public/screenshots",screen+".webp"));
    assert.equal(file.subarray(8,12).toString(),"WEBP");
  }
  assert.doesNotMatch(resourcesSource, /action-team-preparation\.jpg/);
});

test("buyer intelligence has a first-class platform path", async () => {
  const workspace = await read("app/concept/MiniWorkspace.tsx");
  const tour = await read("app/platform/ProductTour.tsx");
  assert.match(workspace, /title: "Buyers".*page: "buyers"/);
  assert.match(tour, /slug: "buyers", name: "Buyers"/);
  assert.match(tour, /step === "buyers"/);
  assert.match(tour, /location.hash.slice/);
  assert.match(await read("app/platform/page.tsx"), /<ProductTour/);
});

test("the main Civant explainer shows how forecasting, buyers, and competitors work together", async () => {
  const understandingSource = await read("app/understanding-civant/page.tsx");

  assert.match(understandingSource, /id="operating-model"/);
  assert.match(understandingSource, /href: "\/platform#forecast"/);
  assert.match(understandingSource, /href: "\/platform#buyers"/);
  assert.match(understandingSource, /href: "\/platform#competitors"/);
  assert.match(understandingSource, /MiniWorkspace start="forecast-pipeline"/);
  assert.doesNotMatch(understandingSource, /coming soon/i);
});

test("the methodology page preserves the deterministic model boundary", async () => {
  const methodologySource = await read("app/methodology/page.tsx");

  assert.match(methodologySource, /model applies fixed rules to procurement records/);
  assert.match(methodologySource, /cannot change a forecast score/);
  assert.match(methodologySource, /seasonal patterns and framework expiry dates/);
  assert.match(methodologySource, /do not enter the timing formula directly/);
  assert.match(methodologySource, /News reports remain background research/);
  assert.match(methodologySource, /compare dated forecasts with the tenders buyers later publish/);
  assert.match(methodologySource, /href="#forecast-validation"/);
  // Editorial links must identify their guides without publishing a full
  // workspace capture (the product walkthrough has its own separate scope).
  for (const [guide, mark] of [
    ["external-signals-in-public-procurement", "calendar"],
    ["competitor-intelligence-in-public-procurement", "supplier"],
  ]) {
    const card = methodologySource.split(`href="/resources/${guide}"`)[1]?.split("</Link>")[0];
    assert.ok(card?.includes(`src="/images/resources/marks/${mark}.svg"`), guide);
    assert.match(card, /alt=""/);
    const art = await read(`public/images/resources/marks/${mark}.svg`);
    assert.match(art, /<title>[^<]+<\/title>/);
    assert.doesNotMatch(art, /<(?:script|image|foreignObject)\b|href=/i);
  }
  assert.doesNotMatch(methodologySource, /screenshots\/(?:alerts|competitors)\.(?:png|webp)/);

  assert.doesNotMatch(methodologySource, /Signal weights are refined/);
  assert.doesNotMatch(methodologySource, /Confidence calibrated/);
  assert.doesNotMatch(methodologySource, /funding rounds/i);
  assert.doesNotMatch(methodologySource, /methodology-hero-model/);
});

test("resource index copy removes synthetic truncation and citation artifacts before display", async () => {
  const resourcesSource = await read("app/resources/page.tsx");

  assert.doesNotMatch(resourcesSource, /【\d|†L/);
  assert.match(resourcesSource, /function publicArticleSummary/);
  assert.match(resourcesSource, /description: publicArticleSummary\(article\)/);
});

test("every Resources route has a unique share image including both hubs", async () => {
  const routes = await readdir("app/resources", { withFileTypes: true });
  const imageRoot = "public/images/resources/share";
  const expected = ["index", ...routes.filter(dir => dir.isDirectory()).map(dir => dir.name)];
  assert.deepEqual((await readdir(imageRoot)).sort(), expected.map(name => name + ".png").sort());
  const seen = new Set();
  for (const name of expected) {
    const png = await readFile(path.join(imageRoot, name + ".png"));
    assert.equal(png.subarray(1, 4).toString(), "PNG", name);
    assert.equal(png.readUInt32BE(16), 1200, name);
    assert.equal(png.readUInt32BE(20), 630, name);
    const content = png.toString("base64");
    assert.ok(!seen.has(content), name);
    seen.add(content);
  }
});

test("supplier evidence stays readable without sending a full competitor screen", async () => {
  const figures = await read("components/site/EditorialFigure.tsx");
  assert.doesNotMatch(figures, /screenshots\/competitors/);
  assert.match(figures, /\/images\/resources\/supplier-categories\.png/);
  assert.match(figures, /16 awards · 11 buyers · €537\.8m/);
  assert.match(figures, /2 awards · 2 buyers · €60m/);
  const excerpt = await readFile("public/images/resources/supplier-categories.png");
  assert.deepEqual([excerpt.readUInt32BE(16), excerpt.readUInt32BE(20)], [1056, 396]);
});

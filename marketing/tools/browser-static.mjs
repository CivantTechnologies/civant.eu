// Start the sealed static route server first. Uses the repository's existing browser
// dependency and an installed Chrome. No screenshots, saved profiles or provider calls.
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";

const port = process.env.MARKETING_PORT ?? "3650";
assert.ok(["3650", "3651"].includes(port), "MARKETING_PORT must be 3650 or 3651");
const origin = "http://127.0.0.1:" + port;
const executablePath = process.env.CHROME_PATH || process.env.PUPPETEER_EXECUTABLE_PATH || process.env.CHROME_BIN;
const browser = await puppeteer.launch({
  ...(executablePath ? { executablePath } : { channel: "chrome" }),
  headless: true,
  args: [
    "--disable-background-networking", "--disable-component-update", "--disable-sync", "--disable-quic",
    "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1",
    "--proxy-server=http://127.0.0.1:1", "--proxy-bypass-list=127.0.0.1",
  ],
});

function verifyHeaders(headers) {
  const policy = headers["content-security-policy"] || "";
  assert.doesNotMatch(policy, /unsafe-eval/i);
  const rules = policy.split(";").map(rule => rule.trim());
  for (const rule of ["default-src 'none'", "connect-src 'self'", "form-action 'none'",
    "frame-ancestors 'none'", "base-uri 'none'", "worker-src 'none'"]) {
    assert.ok(rules.includes(rule), "Missing enforced CSP rule " + rule);
  }
  assert.equal(headers["x-content-type-options"], "nosniff");
  assert.equal(headers["x-frame-options"], "DENY");
  assert.equal(headers["referrer-policy"], "no-referrer");
  assert.match(headers["permissions-policy"], /payment=\(\)/);
  assert.equal(headers["set-cookie"], undefined);
}

async function check(mobile) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const errors = [];
  const viewport = mobile ? { width:390, height:844, isMobile:true, hasTouch:true } : { width:1440, height:930 };
  await page.setViewport(viewport);
  await page.emulateMediaFeatures([
    { name:"prefers-reduced-motion", value:"reduce" },
    { name:"prefers-color-scheme", value:mobile ? "dark" : "light" },
  ]);
  await page.setBypassServiceWorker(true);
  page.setDefaultTimeout(10000);
  await page.setRequestInterception(true);
  page.on("request", request => {
    const url = new URL(request.url());
    if (url.origin !== origin || request.method() !== "GET" || /^\/(api|_vercel)(\/|$)/.test(url.pathname)) {
      errors.push("Forbidden request " + request.resourceType());
      return request.abort("blockedbyclient");
    }
    return request.continue();
  });
  page.on("response", response => {
    if (response.status() >= 400) errors.push("HTTP " + response.status() + " " + new URL(response.url()).pathname);
  });
  page.on("pageerror", () => errors.push("Uncaught page error"));
  page.on("console", message => { if (message.type() === "error") errors.push("Browser console error"); });
  await page.evaluateOnNewDocument(() => {
    document.addEventListener("securitypolicyviolation", () => console.error("CSP violation"));
    document.addEventListener("click", event => {
      const link = event.target.closest("a[href]");
      if (link && new URL(link.href).origin !== location.origin) {
        event.preventDefault();
        event.stopImmediatePropagation();
        console.error("Unexpected external navigation");
      }
    }, true);
  });
  const visible = selector => page.waitForSelector(selector, { visible:true });
  const click = async selector => (await visible(selector)).click();
  const text = async selector => (await visible(selector)).evaluate(el => el.innerText);
  async function healthy() {
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Horizontal overflow");
    assert.equal(await page.$('main form, main [type="submit"], a[href^="/api/"], a[href*="stripe.com"]'), null);
    assert.doesNotMatch(await text("main"), /buy now|buy (vanguard|summit)|start checkout|payment confirmed|booking confirmed|request received/i);
    assert.deepEqual(errors, []);
  }
  async function visit(path) {
    const response = await page.goto(origin + path, { waitUntil:"load" });
    assert.equal(response.status(), 200, path);
    assert.equal(page.url(), origin + path);
    verifyHeaders(response.headers());
    await visible('footer button[aria-haspopup="dialog"]');
    await healthy();
  }
  async function email(scope, subject) {
    const href = "mailto:hello@civant.eu?subject=" + encodeURIComponent(subject);
    const link = await visible(scope + ' a[href="' + href + '"]');
    // Prove the link is actionable without opening the mail client.
    assert.ok(await link.evaluate(el => {
      el.scrollIntoView({ block:"center", behavior:"instant" });
      el.focus({ preventScroll:true });
      const { x, y, width, height } = el.getBoundingClientRect();
      return document.activeElement === el && el.contains(document.elementFromPoint(x + width/2, y + height/2));
    }), "Inaccessible email action");
    assert.match(await text(scope), /hello@civant\.eu/);
  }
  try {
    await visit("/");
    await click('::-p-aria(Reject optional[role="button"])');
    await click('footer button[aria-haspopup="dialog"]');
    await visible('dialog[open] [role="switch"]');
    assert.deepEqual(await page.$$eval('dialog[open] [role="switch"]', els => els.map(el => el.checked)), [false,false]);
    await page.keyboard.press("Escape");
    await page.waitForSelector("dialog[open]", { hidden:true });
    await click('button[aria-label="Expand demo"]');
    const rail = 'dialog[open] [aria-label="Explore features"] button';
    const views = ["panorama", "forecast-pipeline", "finder-filters", "competitors", "buyers", "alerts", "bids", "reports"];
    assert.equal((await page.$$(rail)).length, views.length);
    for (const [index, view] of views.entries()) {
      await click(rail + ":nth-child(" + (index + 1) + ")");
      const img = await visible('dialog[open] [data-screen="' + view + '"] img[src$="/' + view + '.webp"]');
      await img.evaluate(el => { el.scrollIntoView({block:"center"}); });
      await page.waitForFunction(el => el.complete, {}, img);
      assert.ok(await img.evaluate(el => el.naturalWidth > 0), "Broken workspace image " + view);
      await img.evaluate(el => el.decode());
    }
    await page.keyboard.press("Escape");
    await page.waitForSelector("dialog[open]", { hidden:true });
    assert.equal(await text("[data-bid-total]"), "€10,000");
    await click('#bid-calculator [aria-controls="additional-costs"]');
    await page.locator("#preHours").fill("100");
    await page.locator("#expenses").fill("5000");
    assert.equal(await text("[data-bid-total]"), "€20,000");
    await healthy();

    await visit("/pricing/");
    assert.equal(await text("[data-bid-total]"), "€20,000");
    await click('#plans [aria-label="Billing frequency"] button:last-child');
    assert.equal(await text("[data-plan-fee]"), "€7,188");
    const summit = '#plans [data-plan="summit"]';
    assert.match(await text(summit), /Billed €7,188\/year/);
    await click(summit + ' a[href*="plan=summit&billing=annual"]');
    await page.waitForFunction(() => location.pathname === "/contact/" && location.hash === "#contact-form");
    await email("#contact-form", "Civant | Plan enquiry | Summit | Annual");
    assert.match(await text("#contact-form"), /Summit · Annual/);
    await visible('#executive-enquiries a[href="mailto:dorian@civant.eu"]');
    await healthy();
    await visit("/walkthrough/");
    await email("#contact-form", "Civant | 20-minute walkthrough request");
    await visit("/billing/");
    await visible('main a[href="https://app.civant.eu/"]');
    await email("main", "Civant billing enquiry");
    await visit("/january-head-start/");
    if (Date.now() < Date.parse("2027-01-16T00:00:00Z")) {
      await email("#fit-call", "January Head Start 2027 | Request for a 20-minute fit call");
      assert.match(await text("#fit-call"), /doesn’t reserve a place/);
    } else {
      await email("#fit-call", "Existing January Head Start offer");
      assert.match(await text("#fit-call"), /Requests closed on 15 January 2027/);
    }
    await healthy();
    assert.deepEqual(await context.cookies(), []);
    console.log("PASS static marketing journeys and headers at " + viewport.width + "px");
  } finally {
    await context.close();
  }
}

try {
  await check(false);
  await check(true);
} finally {
  await browser.close();
}

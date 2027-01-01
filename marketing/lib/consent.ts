// Preview-only scope. Change the version and ask again before introducing a vendor or purpose.
export const consentKey = "civant.consent";
export const consentVersion = "desk-preview-1";
export const maxAge = 180 * 24 * 60 * 60 * 1000;
export type Choices = { analytics: boolean; advertising: boolean };
export type Decision = Choices & { version: typeof consentVersion; savedAt: number };
export const essentials: Choices = { analytics: false, advertising: false };

export function encodeChoice(choice: Choices, savedAt = Date.now()) {
  return JSON.stringify({ version: consentVersion, savedAt, analytics: choice.analytics, advertising: choice.advertising });
}

export function decodeChoice(raw: string | null, now = Date.now()): Decision | null {
  if (!raw || raw.length > 200) return null;
  try {
    const value = JSON.parse(raw);
    if (!value || value.version !== consentVersion || !Number.isSafeInteger(value.savedAt) ||
        value.savedAt <= 0 || value.savedAt > now || now - value.savedAt >= maxAge ||
        typeof value.analytics !== "boolean" || typeof value.advertising !== "boolean" ||
        encodeChoice(value, value.savedAt) !== raw) return null;
    return value;
  } catch { return null; }
}

// Inert basic-mode model for the review. No loader, global queue, consent ping or vendor ID.
// Never infer permission to personalise ads or transmit user data from ad measurement.
export function previewPolicy(raw: string | null, now = Date.now()) {
  const choice = decodeChoice(raw, now) ?? essentials;
  return {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.advertising ? "granted" : "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    vendors: [] as never[],
  } as const;
}

export const testPreference = "civant.test.measure";
export const testVisit = "civant.test.visit";
export function clearTestMeasurement() {
  try {
    if (sessionStorage.getItem(testPreference) !== null) sessionStorage.removeItem(testPreference);
    if (sessionStorage.getItem(testVisit) !== null) sessionStorage.removeItem(testVisit);
  } catch { /* Storage restrictions cannot authorise measurement. */ }
}

export function readChoice(): string | null {
  try {
    const raw = localStorage.getItem(consentKey);
    return decodeChoice(raw) ? raw : null;
  } catch { return null; }
}

// Called on tab changes and immediately before each optional local count.
// The tab switch only belongs to the exact decision under which it was set.
export function testMeasurementEnabled() {
  try {
    const choice = readChoice();
    if (choice && previewPolicy(choice).analytics_storage === "granted" &&
        sessionStorage.getItem(testPreference) === choice) return true;
  } catch { /* Deny. */ }
  clearTestMeasurement();
  return false;
}

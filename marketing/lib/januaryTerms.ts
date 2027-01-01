// Each version is tied to one immutable edition of the promotion terms.
// Local v1 already offered verification time, unlike the December public page.
export const publicJanuaryTermsVersion = "2026-12-15";
export const legacyJanuaryTermsVersion = "January 2027 local v1";
export const januaryTermsVersion = "2026-12-29";

export function januaryEdition(version: string) {
  switch (version) {
    case januaryTermsVersion:
      return { version, date: version, label: "29 December 2026", verification: true };
    case legacyJanuaryTermsVersion:
      return { version, date: publicJanuaryTermsVersion, label: "15 December 2026 · local v1", verification: true };
    case publicJanuaryTermsVersion:
      return { version, date: version, label: "15 December 2026", verification: false };
    default:
      return null;
  }
}

export function januaryTermsUrl(version: string) {
  return "/legal/january-head-start-2027?version=" + encodeURIComponent(version);
}

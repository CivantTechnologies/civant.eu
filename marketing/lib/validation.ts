export const VALIDATION_RECORD_PATH = "/validation";
export const VALIDATION_RECORD_REVIEWED = "10 August 2026";

export const VALIDATION_SUMMARY =
  "We’ll publish independent findings once we can show what reviewers examined, what they found, what we’ve changed and what remains open.";

export const VALIDATION_PUBLICATION_PRINCIPLES = [
  {
    label: "Independence",
    title: "What does recognition mean?",
    body: "Selection for an award or programme tells you who recognised Civant. Forecast accuracy, security and suitability for your business each need their own evidence.",
  },
  {
    label: "Follow-up",
    title: "What changed after the review?",
    body: "For each material finding we’ll explain the action, progress and remaining risk. We’ll share supporting evidence where it’s safe to do so.",
  },
  {
    label: "Scope",
    title: "What does the evidence cover?",
    body: "A technical review can assess how the software works. Measuring forecast accuracy requires comparing dated forecasts with later tenders.",
  },
] as const;

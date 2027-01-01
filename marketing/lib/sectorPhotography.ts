import type { ReportDefinition } from "./reportDownloads";

// Report cards and thumbnails share the same focal points. Wider market
// headers use the same photographs with framing specific to their layout.
export const sectorPhotos = {
  education: {
    credit: "Fabio Sasso", source: "https://unsplash.com/photos/empty-lecture-hall-with-tiered-seating-and-projector-screen-L5GTAFIeKNA",
    alt: "Empty lecture theatre with tiered seats and a projection screen",
    label: "Education", src: "/concept/scenes/education.webp", position: "50% 53%"
  },
  healthcare: {
    credit: "Accuray", source: "https://unsplash.com/photos/medical-radiation-therapy-machine-in-clinic-QTP8UKW_PgI",
    alt: "Radiotherapy equipment and a treatment couch in an empty clinic",
    label: "Healthcare", src: "/concept/scenes/treatment-room.webp", position: "50% 11%"
  },
  construction: {
    credit: "Maheera Kulsoom", source: "https://unsplash.com/photos/the-sun-is-setting-behind-a-construction-site-hIbo4EesF8s",
    alt: "Tower crane above the frame of a building under construction",
    label: "Public construction", src: "/concept/scenes/construction.webp", position: "center bottom"
  },
};

const reportPhotos: Record<string, (typeof sectorPhotos)[keyof typeof sectorPhotos]> = {
  "education-procurement-outlook-q4-2026": sectorPhotos.education,
  "healthcare-procurement-outlook-q4-2026": sectorPhotos.healthcare,
  "public-construction-procurement-outlook-q4-2026": sectorPhotos.construction,
};

export function reportPhoto(report: ReportDefinition) {
  return reportPhotos[report.slug] ?? { label: report.title, src: report.image, position: "center", alt: report.imageAlt, credit: "", source: "" };
}

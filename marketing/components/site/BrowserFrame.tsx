"use client";

import { type CSSProperties, useState } from "react";
import { VisualDialog } from "./VisualDialog";

function replaceImageExtension(src: string, extension: "avif" | "webp") {
  const suffixIndex = src.search(/[?#]/);
  const path = suffixIndex === -1 ? src : src.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : src.slice(suffixIndex);

  return `${path.replace(/\.[^./]+$/, `.${extension}`)}${suffix}`;
}

const captureOffsets: Record<string, [number, number]> = {
  "/screenshots/panorama.png": [484, 110],
  "/screenshots/forecast-pipeline.png": [242, 57],
  "/screenshots/finder-results.png": [484, 105],
  "/screenshots/buyers.png": [241, 57],
  "/screenshots/bids.png": [242, 60],
};

/**
 * BrowserFrame wraps a screenshot in a minimal browser-chrome UI.
 * Keeps the Civant dark-theme palette so it blends with the site.
 */
export function BrowserFrame({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}) {
  const [open, setOpen] = useState(false);
  const avifSrc = replaceImageExtension(src, "avif");
  const webpSrc = replaceImageExtension(src, "webp");
  // Mask the original sidebar and account toolbar in both views. The
  // content keeps its original proportions even when the visitor zooms.
  const [left, top] = captureOffsets[src] ?? [0, 0];
  const visibleWidth = width - left;
  const mask = {
    "--capture-width": `${100 * width / visibleWidth}%`,
    "--capture-left": `${-100 * left / visibleWidth}%`,
    "--capture-top": `${-100 * top / visibleWidth}%`,
  } as CSSProperties;

  return (
    <figure className="browser-frame" style={mask}>
      <button
        type="button"
        className="browser-frame-button"
        aria-label={`Expand screenshot: ${caption || alt}`}
        onClick={() => setOpen(true)}
      >
        <span className="browser-frame-bar">
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-frame-action">Expand</span>
        </span>
        <picture className="browser-frame-picture">
          <source srcSet={avifSrc} type="image/avif" />
          <source srcSet={webpSrc} type="image/webp" />
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="browser-frame-img"
            loading="lazy"
          />
        </picture>
      </button>
      {caption && <figcaption className="browser-frame-caption">{caption}</figcaption>}

      {open && (
        <VisualDialog title={caption || alt} onClose={() => setOpen(false)}>
          <picture className="browser-frame-picture">
            <source srcSet={avifSrc} type="image/avif" />
            <source srcSet={webpSrc} type="image/webp" />
            <img src={src} alt={alt} width={width} height={height} className="screenshot-lightbox-img" />
          </picture>
        </VisualDialog>
      )}
    </figure>
  );
}

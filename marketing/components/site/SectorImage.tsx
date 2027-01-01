import Image, { type ImageProps } from "next/image";
import { useId } from "react";
import { sectorPhotos } from "../../lib/sectorPhotography";

export function SectorImage(props: ImageProps) {
  const id = useId();
  if (props.src !== sectorPhotos.education.src) return <Image {...props} />;

  // The original lecture hall has amber midtones. Balance the projection
  // screen in sRGB while keeping the dark seats and warm highlights distinct.
  const balanceId = "lecture-light-" + id.replace(/[^a-z0-9_-]/gi, "");
  return (
    <>
      <Image {...props} style={{ ...props.style, filter: `url(#${balanceId})` }} />
      <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id={balanceId} colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0 .180 .341 .490 .635 .765 .871 .937 1" />
              <feFuncG type="table" tableValues="0 .176 .373 .557 .714 .816 .894 .961 1" />
              <feFuncB type="table" tableValues="0 .098 .447 .706 .831 .902 .945 .973 1" />
            </feComponentTransfer>
            <feColorMatrix type="saturate" values="0.8" />
          </filter>
        </defs>
      </svg>
    </>
  );
}

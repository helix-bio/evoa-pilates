import { cn } from "@/lib/utils";

/* The EVOA PILATES logo: the EVOA wordmark with "PILATES" between two rules.
   - tone="light": the deep-green artwork, for LIGHT backgrounds.
   - tone="dark":  the cream artwork, for DARK backgrounds (the same file, recoloured).
   The files (1200 x 415) carry transparent padding, so the image is cropped to the artwork's own bounds
   (x 46-1148, y 41-374) plus a 12px safety margin on every side, so the anti-aliased edge of the last letter is never
   clipped: x 34-1161, y 29-386. The box below has that aspect ratio (1127 x 358) and the image is offset inside it.
   Set the size from outside with a height (e.g. "h-[44px]"); the width follows. */
export function BrandLogo({
  tone,
  className,
  shadow = false,
}: {
  tone: "light" | "dark";
  className?: string;
  /** soft drop shadow, for the cream logo over photography */
  shadow?: boolean;
}) {
  const src = tone === "light" ? "/assets/main/evoa-pilates-logo-green.png" : "/assets/main/evoa-pilates-logo-cream.png";

  return (
    <span className={cn("relative block aspect-[1127/358] overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={cn("absolute max-w-none select-none", shadow && "drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]")}
        style={{ width: "106.47%", left: "-3.02%", top: "-8.10%" }}
      />
    </span>
  );
}

"use client";

import * as React from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export interface GalleryImageItem {
  id: string;
  src: string;
  alt?: string;
  caption?: string;
}

interface SharedElementGalleryProps {
  images: GalleryImageItem[];
  className?: string;
  gridClassName?: string;
}

const spring = {
  type: "spring",
  stiffness: 350,
  damping: 35,
  mass: 1,
} as const;

// The shared-element morph travels from a small grid tile to a
// near-fullscreen box — a spring's settle time grows with distance/shape
// delta, which made it take 600-900ms+ here (vs. a snappy feel for the
// thumbnail's small hover-scale spring above). A fixed-duration tween keeps
// the "zoom into place" morph fast and predictable regardless of how far it
// has to travel.
const layoutTransition = {
  duration: 0.35,
  ease: [0.32, 0.72, 0, 1],
} as const;

const GAP = 12; // px between photos, both axes

interface Measured extends GalleryImageItem {
  ratio: number; // natural width / height
}

interface Row {
  items: Measured[];
  height: number;
}

/**
 * Partition `weights` into exactly `k` contiguous groups while minimizing the
 * largest group sum (classic linear-partition DP). Used to balance gallery
 * rows so every row lands at a similar height — no lone, oversized photo
 * stranded on its own short row with empty space beside it. Returns [start,
 * end) index pairs covering the full input in order.
 */
function balancedRows(weights: number[], k: number): [number, number][] {
  const n = weights.length;
  if (k <= 1) return [[0, n]];
  if (k >= n) return weights.map((_, i) => [i, i + 1] as [number, number]);

  const prefix = [0];
  for (const w of weights) prefix.push(prefix[prefix.length - 1] + w);

  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(k + 1).fill(Infinity));
  const at: number[][] = Array.from({ length: n + 1 }, () => Array(k + 1).fill(0));
  for (let i = 0; i <= n; i++) dp[i][1] = prefix[i];

  for (let j = 2; j <= k; j++) {
    for (let i = 1; i <= n; i++) {
      for (let p = j - 1; p < i; p++) {
        const cost = Math.max(dp[p][j - 1], prefix[i] - prefix[p]);
        if (cost < dp[i][j]) {
          dp[i][j] = cost;
          at[i][j] = p;
        }
      }
    }
  }

  const bounds: number[] = [n];
  let i = n;
  for (let j = k; j > 1; j--) {
    const p = at[i][j];
    bounds.unshift(p);
    i = p;
  }
  bounds.unshift(0);

  const rows: [number, number][] = [];
  for (let r = 0; r < bounds.length - 1; r++) rows.push([bounds[r], bounds[r + 1]]);
  return rows;
}

/**
 * Justified-row gallery (Google Photos / Flickr style) with a shared-element
 * (Framer Motion `layoutId`) transition into a fullscreen lightbox.
 *
 * Every photo is measured for its natural aspect ratio, split into balanced
 * rows, and each row is scaled to a shared height so it fills the container
 * edge-to-edge with no leftover gap — unlike CSS-column masonry, which
 * distributes photos into independent columns of uneven height and can leave
 * a mostly-empty trailing column. Every photo is still shown complete
 * (object-cover only fills tiny rounding remainders, never crops content).
 *
 * Plain `<img>` (not next/image): the row-justified width comes from
 * `flexGrow`/`flexBasis` math done here, and `layoutId` shared-layout
 * animation targets the image element directly — both are awkward with
 * next/image's fill/fixed-size model. Reduced-motion users get a simple
 * fade/scale in the lightbox instead of the shared-layout morph.
 */
export function SharedElementGallery({
  images,
  className,
  gridClassName,
}: SharedElementGalleryProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(0);
  const [ratios, setRatios] = React.useState<Record<string, number>>({});
  const [selected, setSelected] = React.useState<GalleryImageItem | null>(null);
  // Computed synchronously in the same click that opens the lightbox (see
  // `openFrom`) — not in an effect. Deriving it a render later caused the
  // modal image to resize itself right after mount (auto-sized intrinsic
  // box -> explicit computed box), which `layoutId` read as a second
  // layout change chained onto the first, roughly doubling the settle time.
  const [selectedBoxStyle, setSelectedBoxStyle] = React.useState<
    { width: number; height: number } | undefined
  >(undefined);
  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = React.useRef<HTMLElement | null>(null);
  const reduceMotion = usePrefersReducedMotion();

  // Track container width responsively.
  React.useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Measure the natural aspect ratio of every photo, and force a full decode
  // into the browser's image cache while we're at it. The lightbox's first
  // open on a fresh page load was taking 900ms-1.8s to actually paint the
  // photo (confirmed independent of layoutId, transition config, and box
  // sizing) — what's left is the raw cost of decoding a ~2-3MB photo for the
  // first time, which normally happens lazily on first paint. `decode()`
  // pays that cost up front, off the interaction path, while these probes
  // are already fetching each photo anyway for ratio measurement.
  React.useEffect(() => {
    let cancelled = false;
    images.forEach((img) => {
      const probe = new window.Image();
      probe.onload = () => {
        if (cancelled || !probe.naturalHeight) return;
        setRatios((prev) =>
          prev[img.src] ? prev : { ...prev, [img.src]: probe.naturalWidth / probe.naturalHeight },
        );
      };
      probe.src = img.src;
      probe.decode?.().catch(() => {});
    });
    return () => {
      cancelled = true;
    };
  }, [images]);

  const close = React.useCallback(() => setSelected(null), []);

  const openFrom = React.useCallback(
    (image: GalleryImageItem, trigger: HTMLElement) => {
      lastTriggerRef.current = trigger;
      const ratio = ratios[image.src];
      if (ratio) {
        const maxW = window.innerWidth * 0.95;
        const maxH = window.innerHeight * 0.84;
        let w = maxW;
        let h = w / ratio;
        if (h > maxH) {
          h = maxH;
          w = h * ratio;
        }
        setSelectedBoxStyle({ width: Math.round(w), height: Math.round(h) });
      } else {
        setSelectedBoxStyle(undefined);
      }
      setSelected(image);
    },
    [ratios],
  );

  // Escape closes the lightbox.
  React.useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, close]);

  // Lock page scroll, focus the close button, and restore focus on close.
  // Compensates for the removed scrollbar with matching padding so the page
  // doesn't visibly reflow when the lightbox opens.
  React.useEffect(() => {
    if (!selected) return;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      const currentPaddingRight = parseFloat(getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPaddingRight + scrollbarWidth}px`;
    }
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      lastTriggerRef.current?.focus?.();
    };
  }, [selected]);

  const handleDragEnd = React.useCallback(
    (_: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
      if (Math.abs(info.offset.y) > 120 || Math.abs(info.velocity.y) > 400) close();
    },
    [close],
  );

  if (!images || images.length === 0) return null;

  const allMeasured = images.every((img) => ratios[img.src]);
  const targetHeight = width < 640 ? 200 : width < 1024 ? 250 : 300;

  // Build balanced, fully-justified rows once every photo is measured and
  // the container width is known.
  const rows: Row[] = [];
  if (allMeasured && width > 0) {
    const measured: Measured[] = images.map((img) => ({ ...img, ratio: ratios[img.src] }));
    const totalRatio = measured.reduce((s, m) => s + m.ratio, 0);
    const rowCount = Math.max(
      1,
      Math.min(measured.length, Math.round((totalRatio * targetHeight) / width)),
    );
    const bounds = balancedRows(measured.map((m) => m.ratio), rowCount);
    for (const [start, end] of bounds) {
      const items = measured.slice(start, end);
      const ratioSum = items.reduce((s, m) => s + m.ratio, 0);
      const height = (width - GAP * (items.length - 1)) / ratioSum;
      rows.push({ items, height });
    }
  }

  return (
    <div className={cn("w-full", className)}>
      <div
        ref={containerRef}
        className={cn("flex flex-col", gridClassName)}
        style={{ gap: GAP }}
      >
        {allMeasured && width > 0
          ? rows.map((row, ri) => (
              <div key={ri} className="flex" style={{ gap: GAP, height: row.height }}>
                {row.items.map((image) => (
                  <div
                    key={image.id}
                    className="h-full"
                    style={{ flexGrow: image.ratio, flexBasis: 0, minWidth: 0 }}
                  >
                    <motion.button
                      type="button"
                      whileHover={reduceMotion ? undefined : "hover"}
                      whileTap={reduceMotion ? undefined : "tap"}
                      initial="rest"
                      className={cn(
                        "group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-ink-900 text-left shadow-lg shadow-black/40",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                      )}
                      onClick={(event) => openFrom(image, event.currentTarget)}
                      aria-label={`Open gallery photo${image.alt ? `: ${image.alt}` : ""}`}
                    >
                      <motion.img
                        layoutId={reduceMotion ? undefined : `gallery-image-${image.id}`}
                        src={image.src}
                        alt={image.alt ?? "DRACO rocket gallery photo"}
                        loading="lazy"
                        decoding="async"
                        className="block h-full w-full rounded-xl object-cover"
                        variants={{
                          rest: { scale: 1 },
                          hover: { scale: 0.985 },
                          tap: { scale: 0.965 },
                        }}
                        transition={spring}
                        draggable={false}
                      />

                      <motion.div
                        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 }, tap: { opacity: 1 } }}
                        transition={{ duration: 0.2 }}
                        className="pointer-events-none absolute inset-0 rounded-xl bg-black/15"
                      />

                      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10 transition duration-300 group-hover:ring-brand-300/30" />

                      {image.caption && (
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-xl bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <p className="text-sm text-white/90">{image.caption}</p>
                        </div>
                      )}
                    </motion.button>
                  </div>
                ))}
              </div>
            ))
          : // Skeleton while photos are being measured — avoids layout shift.
            images.map((img) => (
              <div
                key={img.id}
                className="aspect-[3/2] w-full animate-pulse rounded-xl border border-white/10 bg-ink-900"
              />
            ))}
      </div>

      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded rocket gallery photo"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.12 : 0.3 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-2xl"
              onClick={close}
              aria-hidden
            />

            <motion.div
              className="relative z-10 flex h-full w-full cursor-zoom-out items-center justify-center p-4"
              drag={reduceMotion ? false : "y"}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.8}
              onDragEnd={handleDragEnd}
              onClick={close}
            >
              <div
                className="flex max-h-[90vh] max-w-[95vw] flex-col items-center gap-4"
                onClick={(event) => event.stopPropagation()}
              >
                <motion.img
                  layoutId={reduceMotion ? undefined : `gallery-image-${selected.id}`}
                  src={selected.src}
                  alt={selected.alt ?? "Selected DRACO rocket gallery photo"}
                  className={cn(
                    "rounded-xl object-contain shadow-2xl shadow-black/60 ring-1 ring-white/10 will-change-transform",
                    selectedBoxStyle ? "" : "h-auto max-h-[84vh] w-auto max-w-[95vw]",
                  )}
                  style={selectedBoxStyle}
                  draggable={false}
                  // Opacity is always explicit (never left to the implicit
                  // layoutId crossfade) — that crossfade could take seconds
                  // to resolve on galleries with many photos, leaving the
                  // expanded image invisible or flashing in dark.
                  initial={{ opacity: 0, scale: reduceMotion ? 0.97 : 1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduceMotion ? 0.97 : 1 }}
                  transition={
                    reduceMotion
                      ? { duration: 0.12 }
                      : { layout: layoutTransition, opacity: { duration: 0.2, ease: "easeOut" } }
                  }
                />

                {selected.caption && (
                  <p className="max-w-3xl text-center text-sm text-white/75">
                    {selected.caption}
                  </p>
                )}
              </div>
            </motion.div>

            <motion.button
              ref={closeButtonRef}
              type="button"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: reduceMotion ? 0 : 0.1, duration: 0.2 }}
              className="absolute right-6 top-6 z-50 rounded-full border border-white/10 bg-white/10 p-2.5 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300/70"
              onClick={close}
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </motion.button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

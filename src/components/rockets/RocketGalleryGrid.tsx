"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { RocketImage } from "@/data/rockets";

interface Props {
  images: RocketImage[];
}

interface Measured extends RocketImage {
  ratio: number; // width / height
}

interface Row {
  items: Measured[];
  height: number;
}

const GAP = 10; // px between photos

/**
 * Partition `weights` into exactly `k` contiguous groups while minimizing the
 * largest group sum (classic linear-partition DP). Used to balance the gallery
 * rows so every row ends up at a similar height — no lone, undersized photo on
 * a trailing row. Returns [start, end) index pairs.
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
 * Justified collage gallery (Google-Photos / Flickr style).
 *
 * Every photo is shown COMPLETE (never cropped). Photos are split into balanced
 * rows, and each row is scaled to a shared height so it fills the full container
 * width edge-to-edge with consistent gaps. Balancing keeps every row at a
 * similar height and avoids a lone, undersized photo on the last row. Clicking a
 * photo opens a full-screen lightbox.
 */
export function RocketGalleryGrid({ images }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<RocketImage | null>(null);

  // Track container width responsively.
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Measure the natural aspect ratio of every image.
  useEffect(() => {
    let cancelled = false;
    images.forEach((img) => {
      const im = new window.Image();
      im.onload = () => {
        if (cancelled || !im.naturalHeight) return;
        setRatios((prev) =>
          prev[img.src] ? prev : { ...prev, [img.src]: im.naturalWidth / im.naturalHeight },
        );
      };
      im.src = img.src;
    });
    return () => {
      cancelled = true;
    };
  }, [images]);

  if (images.length === 0) return null;

  const allMeasured = images.every((img) => ratios[img.src]);
  const targetHeight = width < 640 ? 210 : width < 1024 ? 260 : 300;

  // Build balanced, fully-justified rows once measured and width is known.
  const rows: Row[] = [];
  if (allMeasured && width > 0) {
    const measured: Measured[] = images.map((img) => ({ ...img, ratio: ratios[img.src] }));
    const totalRatio = measured.reduce((s, m) => s + m.ratio, 0);
    // How many rows fit at the target height, then balance photos across them.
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
    <>
      <div ref={containerRef} className="flex flex-col gap-2.5">
        {allMeasured && width > 0
          ? rows.map((row, ri) => (
              <div
                key={ri}
                className="flex"
                style={{ gap: GAP, height: row.height }}
              >
                {row.items.map((img) => (
                  <div
                    key={img.src}
                    className="h-full"
                    style={{ flexGrow: img.ratio, flexBasis: 0, minWidth: 0 }}
                  >
                    <button
                      type="button"
                      onClick={() => setLightbox(img)}
                      className="group relative block h-full w-full overflow-hidden bg-ink-900"
                      aria-label={`Open ${img.alt}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </button>
                  </div>
                ))}
              </div>
            ))
          : // Skeleton while images are being measured — avoids layout shift.
            images.map((img) => (
              <div
                key={img.src}
                className="aspect-[3/2] w-full animate-pulse bg-white/[0.03]"
              />
            ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
      )}
    </>
  );
}

function Lightbox({ image, onClose }: { image: RocketImage; onClose: () => void }) {
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/95 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center text-platinum/85 hover:text-white"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>
      <div className="relative h-[88vh] w-[92vw]" onClick={(e) => e.stopPropagation()}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="92vw"
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
}

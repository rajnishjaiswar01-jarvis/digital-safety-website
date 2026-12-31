"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import {
  SCREENSHOT_CATEGORIES,
  SCREENSHOT_SLOTS,
  type ScreenshotCategory,
  type ScreenshotItem,
} from "@/config/screenshots";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function PlaceholderScreen({ item }: { item: ScreenshotItem }) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-canvas p-4">
      <div className="flex items-center justify-between">
        <span className="h-1.5 w-8 rounded-full bg-line-strong" />
        <span className="font-mono text-[10px] text-fg-muted">
          {item.milestone}
        </span>
      </div>

      <div className="flex flex-col items-center px-3 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-line-strong bg-surface text-fg-muted">
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="mt-4 font-display text-sm font-semibold text-fg">
          Screenshot Pending
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
          Reserved for real Android capture of{" "}
          <span className="font-medium text-fg-secondary">{item.title}</span>.
        </p>
        <span className="mt-4 rounded-md border border-line bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted">
          {item.suggestedFileName}
        </span>
      </div>

      <div className="flex items-center justify-center">
        <span className="h-1 w-14 rounded-full bg-line-strong" />
      </div>
    </div>
  );
}

export function ScreenshotGallery() {
  const [category, setCategory] = useState<ScreenshotCategory>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () =>
      category === "all"
        ? SCREENSHOT_SLOTS
        : SCREENSHOT_SLOTS.filter((item) => item.category === category),
    [category]
  );

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visibleItems.length]);

  return (
    <div>
      <div
        className="mb-10 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter screenshots by category"
      >
        {SCREENSHOT_CATEGORIES.map((tab) => {
          const isSelected = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCategory(tab.id);
                setActiveIndex(null);
              }}
              aria-pressed={isSelected}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                isSelected
                  ? "border-accent bg-accent text-white"
                  : "border-line-strong bg-surface text-fg-secondary hover:bg-subtle hover:text-fg"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => (
          <article
            key={item.id}
            className="surface-card flex flex-col overflow-hidden rounded-3xl p-4 transition-colors hover:border-line-strong"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] border border-line bg-canvas text-left"
              aria-label={`Open ${item.title} preview`}
            >
              {item.imageSrc ? (
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <PlaceholderScreen item={item} />
              )}

              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface/90 text-fg-secondary opacity-0 shadow-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>

            <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-semibold tracking-[-0.015em] text-fg">
                  {item.title}
                </h2>
                <Badge tone={item.imageSrc ? "ok" : "amber"}>
                  {item.imageSrc ? "Captured" : "Placeholder"}
                </Badge>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                {item.caption}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox modal */}
      {activeItem && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} screenshot detail`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="surface-elevated relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-surface"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <h3 className="font-display text-base font-semibold text-fg">
                  {activeItem.title}
                </h3>
                <p className="font-mono text-[11px] text-fg-muted">
                  {activeIndex + 1} / {visibleItems.length} ·{" "}
                  {activeItem.imageSrc ? "Real screenshot" : "Awaiting capture"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-fg hover:bg-subtle"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-canvas p-6">
              <div className="aspect-[9/16] max-h-[60vh] w-full max-w-[300px] overflow-hidden rounded-[1.75rem] border border-line-strong bg-surface shadow-sm">
                {activeItem.imageSrc ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={activeItem.imageSrc}
                      alt={activeItem.imageAlt}
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <PlaceholderScreen item={activeItem} />
                )}
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-fg-secondary">{activeItem.caption}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visibleItems.length) %
                        visibleItems.length
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg hover:bg-subtle"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % visibleItems.length)
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg hover:bg-subtle"
                  aria-label="Next screenshot"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

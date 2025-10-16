"use client";

import { useId, useState } from "react";
import clsx from "clsx";
import Image from "next/image";

import type { LessonMedia } from "@/lib/sampleData";

type Props = {
  media: LessonMedia[];
  title: string;
};

const controlLabels = {
  image: "Image",
  audio: "Audio clip",
  video: "Video clip",
} as const;

export function MediaGallery({ media, title }: Props) {
  const [activeId, setActiveId] = useState(media[0]?.src ?? "");
  const labelledBy = useId();

  return (
    <section aria-labelledby={labelledBy} className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <h3 id={labelledBy} className="text-sm font-semibold text-slate-600">
          Enriched lesson assets
        </h3>
        <div className="flex gap-2">
          {media.map((item) => {
            const isActive = item.src === activeId;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveId(item.src)}
                className={clsx(
                  "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold transition-all",
                  isActive ? "border-teal-400 bg-teal-50 text-teal-600" : "border-slate-200 text-slate-400 hover:border-teal-200"
                )}
                aria-pressed={isActive}
                aria-label={`Show ${controlLabels[item.type]} for ${title}`}
              >
                {controlLabels[item.type].slice(0, 1)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
        {media.map((item) => {
          const isActive = item.src === activeId;
          const commonClasses = clsx("h-full w-full transition-all duration-500", isActive ? "opacity-100" : "pointer-events-none opacity-0 absolute");
          switch (item.type) {
            case "image":
              return (
                <figure key={item.src} className={clsx(commonClasses, "relative aspect-video")}
                  aria-hidden={!isActive}
                  role={isActive ? "group" : undefined}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover"
                    priority={false}
                  />
                  <figcaption className="sr-only">{item.alt}</figcaption>
                </figure>
              );
            case "audio":
              return (
                <div key={item.src} className={clsx(commonClasses, "flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-teal-600 via-teal-500 to-teal-400 p-6 text-white")}
                  aria-hidden={!isActive}
                >
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs uppercase tracking-wide">Native audio</span>
                  <p className="text-center text-lg font-semibold leading-tight">Listen and shadow the phrase.</p>
                  <audio
                    key={`${item.src}-${isActive}`}
                    controls
                    className="w-full max-w-xs"
                    aria-label={item.alt}
                    src={item.src}
                  />
                </div>
              );
            case "video":
              return (
                <div key={item.src} className={clsx(commonClasses, "overflow-hidden bg-black")}
                  aria-hidden={!isActive}
                >
                  <video
                    src={item.src}
                    className="h-full w-full"
                    controls
                    preload="metadata"
                    aria-label={item.alt}
                  />
                </div>
              );
            default:
              return null;
          }
        })}
      </div>
    </section>
  );
}

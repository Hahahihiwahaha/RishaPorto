"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Gallery() {
  const { gallery } = portfolioData;
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      else if (e.key === "ArrowLeft")
        setActiveIdx((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length));
      else if (e.key === "ArrowRight")
        setActiveIdx((i) => (i === null ? null : (i + 1) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIdx, gallery.length]);

  const activeItem = activeIdx !== null ? gallery[activeIdx] : null;

  return (
    <section
      id="gallery"
      className="relative px-6 sm:px-[10%] lg:px-[15%] py-20 sm:py-24 scroll-mt-20"
    >
      <div className="w-full">
        <SectionHeading
          index="05"
          label="Gallery"
          title="Snapshots & moments."
          subtitle="Click any photo to view it in full."
        />

        {/* Compact max-4-per-row photo grid, no captions */}
        <ul className="flex flex-wrap justify-center gap-3 sm:gap-3.5">
          {gallery.map((item, idx) => {
            const isLandscape = item.orientation === "landscape";
            return (
              <li
                key={item.id}
                className="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.75rem)/3)] lg:w-[calc((100%-2.625rem)/4)]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Open gallery photo ${idx + 1}`}
                  className={`group relative w-full overflow-hidden rounded-2xl border border-[#8fa7ff]/18 bg-[#070b2e] shadow-[0_10px_28px_rgba(2,4,24,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9cfce8]/50 cursor-pointer block ${
                    isLandscape ? "aspect-[4/3]" : "aspect-[3/4]"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 18vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    style={{ objectPosition: item.objectPosition ?? "center" }}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Clean Fullscreen Lightbox (photo only, no captions) */}
      {typeof document !== "undefined" &&
        activeItem &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Photo preview"
            className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              aria-label="Close photo"
              tabIndex={-1}
              onClick={() => setActiveIdx(null)}
              className="absolute inset-0 bg-[#01030f]/90 cursor-default"
            />

            <div className="relative z-10 flex flex-col items-center max-w-5xl w-full max-h-[90vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={activeItem.src}
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[84vh] max-w-full w-auto h-auto rounded-2xl border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.75)] object-contain select-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close photo"
              className="fixed top-5 right-5 z-20 grid place-items-center w-10 h-10 rounded-full bg-[#060a2c]/90 border border-white/15 text-white hover:bg-white/15 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((i) => (i === null ? 0 : (i - 1 + gallery.length) % gallery.length))
                  }
                  aria-label="Previous photo"
                  className="fixed left-4 top-1/2 -translate-y-1/2 z-20 grid place-items-center w-10 h-10 rounded-full bg-[#060a2c]/90 border border-white/15 text-white hover:bg-white/15 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((i) => (i === null ? 0 : (i + 1) % gallery.length))
                  }
                  aria-label="Next photo"
                  className="fixed right-4 top-1/2 -translate-y-1/2 z-20 grid place-items-center w-10 h-10 rounded-full bg-[#060a2c]/90 border border-white/15 text-white hover:bg-white/15 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>,
          document.body
        )}
    </section>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { WorkImagesDialog } from "./dialog";
import { getTileSpanClasses } from "./helpers";

export function WorkImagesGrid({
  images,
  emptyMessage,
}: {
  images: string[];
  emptyMessage: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const hasMultipleImages = images.length > 1;
  const useTiltEffect = images.length <= 8;

  const goToNextImage = () => {
    if (!images.length) return;

    setSelectedIndex((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % images.length;
    });
  };

  const goToPreviousImage = () => {
    if (!images.length) return;

    setSelectedIndex((prev) => {
      if (prev === null) return 0;
      return (prev - 1 + images.length) % images.length;
    });
  };

  if (images.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border px-4 py-5 text-sm text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-3xl">
        <div className="grid grid-flow-dense grid-cols-2 auto-rows-[96px] gap-3 sm:grid-cols-6 sm:auto-rows-[108px] lg:auto-rows-[120px]">
          {images.map((imageUrl, index) => (
            <button
              key={`${imageUrl}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`group relative h-full w-full overflow-hidden rounded-2xl border border-border/70 text-left outline-none transition duration-300 hover:shadow-[0_14px_35px_-18px_rgba(0,0,0,0.45)] focus-visible:ring-2 focus-visible:ring-primary ${getTileSpanClasses(index, images.length)} ${useTiltEffect ? (index % 2 === 0 ? "sm:rotate-[0.2deg]" : "sm:-rotate-[0.2deg]") : "rotate-0"}`}
              aria-label={`Abrir imagem ${index + 1} em tamanho completo`}
            >
              <Image
                src={imageUrl}
                alt={`Trabalho ${index + 1}`}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              {index === 0 && images.length > 2 ? (
                <span className="absolute left-2 top-2 rounded-full border border-white/20 bg-black/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                  Destaque
                </span>
              ) : null}
              <span className="absolute bottom-2 left-2 rounded-full border border-white/20 bg-black/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white opacity-0 transition group-hover:opacity-100">
                Toque para ampliar
              </span>
            </button>
          ))}
        </div>
      </div>

      <WorkImagesDialog
        images={images}
        selectedIndex={selectedIndex}
        hasMultipleImages={hasMultipleImages}
        onClose={() => setSelectedIndex(null)}
        onPrevious={goToPreviousImage}
        onNext={goToNextImage}
      />
    </>
  );
}

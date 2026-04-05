"use client";

import type { GallerySettings } from "@/domains/catalog/types";
import { cn } from "@/lib/shadcn/utils";
import { ImageIcon, XIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import { useState, useCallback } from "react";

interface GallerySectionProps {
  images: string[];
  gallerySettings: GallerySettings;
}

export function GallerySection({ images, gallerySettings }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const goToNext = useCallback(() => {
    if (selectedIndex === null || images.length === 0) return;
    setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % images.length));
  }, [images.length, selectedIndex]);

  const goToPrevious = useCallback(() => {
    if (selectedIndex === null || images.length === 0) return;
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + images.length) % images.length
    );
  }, [images.length, selectedIndex]);

  const getGridCols = () => {
    switch (gallerySettings.columns) {
      case 2:
        return "grid-cols-2";
      case 4:
        return "grid-cols-2 sm:grid-cols-4";
      default:
        return "grid-cols-2 sm:grid-cols-3";
    }
  };

  const getMasonryCols = () => {
    switch (gallerySettings.columns) {
      case 2:
        return "columns-2";
      case 4:
        return "columns-2 sm:columns-4";
      default:
        return "columns-2 sm:columns-3";
    }
  };

  return (
    <section id="gallery" className="animate-in fade-in-10 slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-px w-8 bg-primary" />
        <h2 className="font-(family-name:--font-unbounded) text-2xl font-bold uppercase tracking-tight text-foreground sm:text-3xl">
          Galeria
        </h2>
        <span className="rounded-full border border-border/50 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
          {images.length} {images.length === 1 ? "trabalho" : "trabalhos"}
        </span>
      </div>

      {images.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/70 bg-card/40 py-16 text-center">
          <ImageIcon className="size-12 text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground">
            Nenhum trabalho adicionado ainda.
          </p>
        </div>
      ) : gallerySettings.layout === "carousel" ? (
        <div className="overflow-x-auto pb-2">
          <div className="flex snap-x snap-mandatory gap-3">
            {images.map((imageUrl, index) => (
              <button
                key={`${imageUrl}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group relative aspect-square min-w-[78%] snap-start overflow-hidden rounded-2xl border border-border/50 bg-card/60 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 sm:min-w-[44%] lg:min-w-[31%]"
                aria-label={`Ver imagem ${index + 1}`}
              >
                <Image
                  src={imageUrl}
                  alt={`Trabalho ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 32vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  Ver em tamanho real
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : gallerySettings.layout === "masonry" ? (
        <div className={cn("gap-3", getMasonryCols())}>
          {images.map((imageUrl, index) => (
            <button
              key={`${imageUrl}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border/50 bg-card/60 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
              aria-label={`Ver imagem ${index + 1}`}
            >
              <div className="relative aspect-4/5 w-full">
                <Image
                  src={imageUrl}
                  alt={`Trabalho ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  Ver em tamanho real
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className={cn("grid gap-3", getGridCols())}>
          {images.map((imageUrl, index) => (
            <button
              key={`${imageUrl}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={cn(
                "group relative aspect-square overflow-hidden rounded-2xl border border-border/50 bg-card/60 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10",
                index === 0 && images.length > 4 && "sm:col-span-2 sm:row-span-2"
              )}
              aria-label={`Ver imagem ${index + 1}`}
            >
              <Image
                src={imageUrl}
                alt={`Trabalho ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                Ver em tamanho real
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelectedIndex(null);
            if (e.key === "ArrowRight") goToNext();
            if (e.key === "ArrowLeft") goToPrevious();
          }}
        >
          <button
            type="button"
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(null);
            }}
            aria-label="Fechar"
          >
            <XIcon className="size-6" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
                aria-label="Anterior"
              >
                <ChevronLeftIcon className="size-6" />
              </button>
              <button
                type="button"
                className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                aria-label="Próxima"
              >
                <ChevronRightIcon className="size-6" />
              </button>
            </>
          )}

          <div
            className="relative max-h-[85vh] max-w-[85vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[selectedIndex]}
              alt={`Trabalho ${selectedIndex + 1}`}
              width={1200}
              height={1200}
              className="max-h-[85vh] w-auto rounded-lg object-contain"
            />
            <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-white/60">
              {selectedIndex + 1} / {images.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

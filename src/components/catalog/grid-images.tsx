"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

function getTileSpanClasses(index: number, total: number) {
  if (total === 1) {
    return "col-span-2 row-span-3 sm:col-span-6 sm:row-span-4";
  }

  if (total === 2) {
    return index === 0
      ? "col-span-2 row-span-2 sm:col-span-4 sm:row-span-3"
      : "col-span-2 row-span-2 sm:col-span-2 sm:row-span-3";
  }

  const pattern = [
    "col-span-2 row-span-2 sm:col-span-3 sm:row-span-3",
    "col-span-1 row-span-1 sm:col-span-3 sm:row-span-1",
    "col-span-1 row-span-1 sm:col-span-2 sm:row-span-2",
    "col-span-1 row-span-1 sm:col-span-2 sm:row-span-2",
    "col-span-2 row-span-1 sm:col-span-2 sm:row-span-1",
    "col-span-2 row-span-2 sm:col-span-4 sm:row-span-2",
  ];

  return pattern[index % pattern.length];
}

export function WorkImagesGrid({
  images,
  emptyMessage,
}: {
  images: string[];
  emptyMessage: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const hasMultipleImages = images.length > 1;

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
      <div className="grid grid-cols-2 auto-rows-[100px] gap-3 sm:grid-cols-6 sm:auto-rows-[110px] lg:auto-rows-[130px]">
        {images.map((imageUrl, index) => (
          <button
            key={`${imageUrl}-${index}`}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className={`group relative h-full w-full overflow-hidden rounded-2xl border border-border/70 text-left outline-none transition duration-300 hover:shadow-[0_14px_35px_-18px_rgba(0,0,0,0.45)] focus-visible:ring-2 focus-visible:ring-primary ${getTileSpanClasses(index, images.length)} ${index % 2 === 0 ? "sm:rotate-[0.2deg]" : "sm:-rotate-[0.2deg]"}`}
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

      <Dialog
        open={selectedIndex !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedIndex(null);
          }
        }}
      >
        <DialogContent className="max-w-5xl border-border bg-card/95 p-2 text-foreground sm:p-3">
          <DialogTitle className="sr-only">Visualização da imagem</DialogTitle>
          <DialogDescription className="sr-only">
            Imagem ampliada do portfólio
          </DialogDescription>

          <div className="relative h-[70vh] w-full overflow-hidden rounded-xl bg-muted/40">
            {selectedIndex !== null ? (
              <Image
                src={images[selectedIndex]}
                alt={`Trabalho ${selectedIndex + 1}`}
                fill
                className="object-contain rounded-4xl"
                sizes="100vw"
                priority
              />
            ) : null}

            {selectedIndex !== null && hasMultipleImages ? (
              <>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="secondary"
                  onClick={goToPreviousImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/85"
                  aria-label="Imagem anterior"
                >
                  <ChevronLeftIcon className="size-4" />
                </Button>

                <Button
                  type="button"
                  size="icon-sm"
                  variant="secondary"
                  onClick={goToNextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/85"
                  aria-label="Próxima imagem"
                >
                  <ChevronRightIcon className="size-4" />
                </Button>
              </>
            ) : null}
          </div>

          {selectedIndex !== null ? (
            <div className="space-y-2 px-1 pb-1">
              <p className="text-center text-xs text-muted-foreground">
                Imagem {selectedIndex + 1} de {images.length}
              </p>

              {hasMultipleImages ? (
                <div className="flex gap-2 overflow-x-auto px-1 pb-1">
                  {images.map((thumbUrl, thumbIndex) => {
                    const isActive = thumbIndex === selectedIndex;

                    return (
                      <button
                        key={`${thumbUrl}-${thumbIndex}-thumb`}
                        type="button"
                        onClick={() => setSelectedIndex(thumbIndex)}
                        aria-label={`Ir para imagem ${thumbIndex + 1}`}
                        className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border transition ${isActive ? "border-primary ring-2 ring-primary/35" : "border-border/70 opacity-70 hover:opacity-100"}`}
                      >
                        <Image
                          src={thumbUrl}
                          alt={`Miniatura ${thumbIndex + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

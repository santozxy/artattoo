"use client";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";
import { useState } from "react";

export function WorkImagesGrid({
  images,
  emptyMessage,
}: {
  images: string[];
  emptyMessage: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border px-4 py-5 text-sm text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((imageUrl, index) => (
          <button
            key={`${imageUrl}-${index}`}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-border/70 text-left outline-none transition duration-300 hover:-rotate-1 hover:shadow-[0_14px_35px_-18px_rgba(0,0,0,0.45)] focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={`Abrir imagem ${index + 1} em tamanho completo`}
          >
            <Image
              src={imageUrl}
              alt={`Trabalho ${index + 1}`}
              fill
              className="object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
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
          </div>

          {selectedIndex !== null ? (
            <p className="px-2 pb-1 text-center text-xs text-muted-foreground">
              Imagem {selectedIndex + 1} de {images.length}
            </p>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

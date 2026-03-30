import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Image from "next/image";

interface WorkImagesDialogProps {
  images: string[];
  selectedIndex: number | null;
  hasMultipleImages: boolean;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function WorkImagesDialog({
  images,
  selectedIndex,
  hasMultipleImages,
  onClose,
  onPrevious,
  onNext,
}: WorkImagesDialogProps) {
  return (
    <Dialog
      open={selectedIndex !== null}
      onOpenChange={(open) => !open && onClose()}
    >
      <DialogContent className="w-[calc(100vw-1rem)] max-w-5xl border-0 bg-transparent p-0 shadow-none sm:w-[calc(100vw-2rem)]">
        <DialogTitle className="sr-only">Visualização da imagem</DialogTitle>
        <DialogDescription className="sr-only">
          Imagem ampliada do portfólio
        </DialogDescription>

        <div className="max-h-[92vh] overflow-hidden rounded-2xl border border-border bg-card/90 p-2 sm:p-3">
          <div className="relative h-[58vh] min-h-56 w-full overflow-hidden rounded-xl sm:h-[64vh] lg:h-[70vh]">
            {selectedIndex !== null ? (
              <Image
                src={images[selectedIndex]}
                alt={`Trabalho ${selectedIndex + 1}`}
                fill
                className="object-contain rounded-2xl"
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
                  onClick={onPrevious}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/85 border"
                  aria-label="Imagem anterior"
                >
                  <ChevronLeftIcon className="size-4" />
                </Button>

                <Button
                  type="button"
                  size="icon-sm"
                  variant="secondary"
                  onClick={onNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/85 border"
                  aria-label="Próxima imagem"
                >
                  <ChevronRightIcon className="size-4" />
                </Button>
              </>
            ) : null}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

interface BudgetImagePreviewDialogProps {
  previewImage: string | null;
  onOpenChange: () => void;
}

export function BudgetImagePreviewDialog({
  previewImage,
  onOpenChange,
}: BudgetImagePreviewDialogProps) {
  return (
    <Dialog open={!!previewImage} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl overflow-hidden border-border/50 p-0">
        <DialogHeader className="border-b border-border/50 p-4">
          <DialogTitle>Imagem de referência</DialogTitle>
          <DialogDescription>Referência enviada pelo cliente</DialogDescription>
        </DialogHeader>
        {previewImage && (
          <div className="relative aspect-square max-h-[70vh] w-full bg-black">
            <Image
              src={previewImage}
              alt="Referência ampliada"
              fill
              sizes="100vw"
              quality={0.6}
              loading="lazy"
              className="object-contain"
            />
          </div>
        )}
        <div className="flex justify-end border-t border-border/50 p-3">
          <a
            href={previewImage || ""}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            Abrir original
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

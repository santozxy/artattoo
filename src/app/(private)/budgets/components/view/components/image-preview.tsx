import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";

interface ImagePreviewDialogProps {
  previewImage: string | null;
  onOpenChange: () => void;
}

export function ImagePreviewDialog({
  previewImage,
  onOpenChange,
}: ImagePreviewDialogProps) {
  return (
    <Dialog open={!!previewImage} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl overflow-hidden border p-0">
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
              quality={60}
              loading="lazy"
              className="object-contain"
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";

interface QrCodePanelProps {
  qrCode: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QrCodePanel({
  qrCode,
  open,
  onOpenChange,
}: QrCodePanelProps) {
  if (!qrCode) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-md rounded-2xl p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle>Conectar WhatsApp</DialogTitle>
          <DialogDescription>
            Escaneie o QR Code abaixo no WhatsApp para concluir a conexão.
          </DialogDescription>
        </DialogHeader>

        <div className="mx-auto w-full max-w-72 rounded-xl border border-border/70 bg-white p-2 sm:p-3">
          <Image
            src={qrCode}
            alt="QR Code de conexão do WhatsApp"
            width={320}
            height={320}
            unoptimized
            className="h-auto w-full"
          />
        </div>

        <p className="text-center text-xs text-muted-foreground">
          O status será atualizado automaticamente após a leitura.
        </p>
      </DialogContent>
    </Dialog>
  );
}

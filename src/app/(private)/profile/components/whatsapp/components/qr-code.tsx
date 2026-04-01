import Image from "next/image";

interface QrCodePanelProps {
  qrCode: string | null;
  pairingCode: string | null;
  visible: boolean;
}

export function QrCodePanel({
  qrCode,
  pairingCode,
  visible,
}: QrCodePanelProps) {
  if (!visible || !qrCode) {
    return null;
  }

  return (
    <div className="rounded-xl border border-border/70 p-4 space-y-3">
      <p className="text-sm text-muted-foreground">
        Escaneie o QR Code abaixo com o WhatsApp para concluir a conexao.
      </p>

      <div className="w-full flex justify-center">
        <Image
          src={qrCode}
          alt="QR Code de conexao do WhatsApp"
          width={208}
          height={208}
          unoptimized
          className="h-52 w-52 rounded-lg border border-border/70 bg-white p-2"
        />
      </div>

      {pairingCode ? (
        <p className="text-center text-sm text-muted-foreground">
          Codigo de pareamento:{" "}
          <span className="font-medium">{pairingCode}</span>
        </p>
      ) : null}
    </div>
  );
}

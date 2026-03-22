import Image from "next/image";

export function WorkImagesGrid({
  images,
  emptyMessage,
}: {
  images: string[];
  emptyMessage: string;
}) {
  if (images.length === 0) {
    return (
      <div className="rounded-lg border border-dashed px-4 py-5 text-sm text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {images.map((imageUrl, index) => (
        <div
          key={`${imageUrl}-${index}`}
          className="relative aspect-square overflow-hidden rounded-xl border border-border/70"
        >
          <Image
            src={imageUrl}
            alt={`Trabalho ${index + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

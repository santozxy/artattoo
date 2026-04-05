import { cn } from "@/lib/utils";
import { Particles } from "@/components/ui/particles";
import type { CSSProperties, ReactNode } from "react";

interface CatalogShellProps {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
  embedded?: boolean;
  showParticles?: boolean;
}

export function CatalogShell({
  children,
  style,
  className,
  embedded = false,
  showParticles = true,
}: CatalogShellProps) {
  return (
    <main
      className={cn(
        "relative overflow-hidden bg-background",
        embedded ? "min-h-192" : "min-h-screen",
        className,
      )}
      style={style}
    >
      <div
        className={cn(
          "pointer-events-none inset-0",
          embedded ? "absolute" : "fixed",
        )}
      >
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-size-[40px_40px]" />
        {showParticles && (
          <Particles className="absolute inset-0 opacity-50" quantity={48} />
        )}
      </div>

      <div className="relative">{children}</div>
    </main>
  );
}

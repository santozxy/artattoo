import { cn } from "@/lib/shadcn/utils";
import { getUserInitials } from "@/utils/text";

interface ClientAvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

export function ClientAvatar({ name, size = "sm", className }: ClientAvatarProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-linear-to-br from-primary/20 to-primary/5 text-primary font-bold shrink-0",
        sizeClasses[size],
        className
      )}
    >
      {getUserInitials(name)}
    </div>
  );
}

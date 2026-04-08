import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-medium">
      <span className="font-(family-name:--font-unbounded) text-xl font-bold tracking-tight bg-linear-to-r from-primary via-primary/50 dark:via-yellow-200/80 to-primary bg-clip-text text-transparent">
        Artattoo
      </span>
    </Link>
  );
}

import Link from 'next/link';
import React from 'react'

export default function PoweredBy() {
  return (
    <div className="flex items-center text-center px-4 py-4 gap-2 justify-center">
      <p className=" font-semibold uppercase tracking-[0.2em] text-muted-foreground text-xs">
        Powered by
      </p>
      <Link href="/" className="flex items-center gap-2 font-medium">
        <span className="font-(family-name:--font-unbounded)  font-bold tracking-tight bg-linear-to-r from-primary via-primary/50 dark:via-yellow-200/80 to-primary bg-clip-text text-transparent">
          Artattoo
        </span>
      </Link>
    </div>
  );
}

"use client";
import { usePathname } from "next/navigation";
import { identifierLinks } from "./helpers";

export function Pathname() {
  const pathname: string = usePathname();
  return <span>{identifierLinks[pathname]}</span>;
}

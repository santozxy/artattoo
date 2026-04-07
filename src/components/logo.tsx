"use client";
import Image from "next/image";
import Link from "next/link";
import { images } from "../../public/assets";

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export function Logo({width = 140, height = 120, className}: LogoProps) {
  return (
    <Link href="/">
      <Image
        src={images.logo}
        preload
        alt="Artattoo Logo"
        width={width}
        height={height}
        className={className}
      />
    </Link>
  );
}

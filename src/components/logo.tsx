import Image from "next/image";
import Link from "next/link";
import { images } from "../../public/assets";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-medium">
      <div className="flex items-center space-x-2">
        <Image
          src={images.logoDark}
          alt="Rentz Logo"
          width={32}
          height={32}
          className="dark:block hidden"
        />
        <Image
          src={images.logoLight}
          alt="Rentz Logo"
          width={32}
          height={32}
          className="block dark:hidden"
        />
        <span className="font-medium text-lg">
          Rent
          <span className="font-bold text-lg text-primary">z</span>
        </span>
      </div>
    </Link>
  );
}

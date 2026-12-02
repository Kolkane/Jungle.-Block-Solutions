import Image from "next/image";
import Link from "next/link";

/* Logo et nom, avec retour à l'accueil. Partagé par l'accueil et les pages légales. */
export default function Brand() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <span className="grid h-9 w-9 flex-none place-items-center overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
        <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" priority />
      </span>
      <span className="whitespace-nowrap font-display text-sm font-medium sm:text-base">
        Jungle.Block Solutions
      </span>
    </Link>
  );
}

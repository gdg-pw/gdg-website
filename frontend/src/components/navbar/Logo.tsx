import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="relative flex w-fit shrink-0 items-center gap-3">
      <Image
        src="/logo.png"
        width={80}
        height={50}
        alt=""
        loading="eager"
        className="h-8 w-auto"
      />

      <span className="flex flex-col leading-tight whitespace-nowrap max-lg:sr-only">
        <span className="text-sm font-medium">Google Developer Groups</span>
        <span className="text-xs font-light text-muted-foreground">
          Politechnika Warszawska
        </span>
      </span>
    </Link>
  );
}

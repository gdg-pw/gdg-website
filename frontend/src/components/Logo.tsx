import Image from "next/image";

export function Logo() {
  return (
    <div className="flex items-center gap-4">
      <Image src="/logo.svg" width={60} height={60} alt="Logo GDG" />
      <div className="hidden md:flex flex-col">
        <span className="font-semibold">Google Developer Groups</span>
        <span className="text-sm">Politechnika Warszawska</span>
      </div>
    </div>
  );
}

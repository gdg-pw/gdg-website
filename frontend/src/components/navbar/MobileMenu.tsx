"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { getActiveHref, navItems } from "./nav-items";

const DESKTOP_QUERY = "(min-width: 48rem)";

const iconButton =
  "flex size-10 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-muted";

export default function MobileMenu() {
  const pathname = usePathname();
  const activeHref = getActiveHref(pathname);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openMenu = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const closeMenu = () => dialogRef.current?.close();
  const restoreScroll = () => {
    document.documentElement.style.overflow = "";
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const media = window.matchMedia(DESKTOP_QUERY);
    const close = () => dialog?.close();

    media.addEventListener("change", close);
    return () => {
      media.removeEventListener("change", close);
      close();
      document.documentElement.style.overflow = "";
    };
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-label="Otwórz menu"
        aria-haspopup="dialog"
        className={iconButton}
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onClose={restoreScroll}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="fixed inset-y-0 right-auto left-0 z-50 m-0 h-dvh max-h-none w-[90vw] max-w-md -translate-x-full bg-background text-foreground transition-[translate,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-black/0 backdrop:transition-[background-color,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:translate-x-0 open:backdrop:bg-black/50 motion-reduce:transition-none starting:open:-translate-x-full starting:open:backdrop:bg-black/0"
      >
        <div className="flex h-full flex-col overflow-y-auto border-r-2 border-component-outline">
          <div className="flex h-16 shrink-0 items-center gap-3 border-b-2 border-component-outline px-4">
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Zamknij menu"
              className={iconButton}
            >
              <X aria-hidden="true" className="size-6" />
            </button>
            <span className="font-pixel text-2xl">Menu</span>
          </div>

          <nav aria-label="Menu mobilne" className="flex flex-col gap-1 p-4">
            {navItems.map(({ name, href }) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                aria-current={href === activeHref ? "page" : undefined}
                className="rounded-sm p-3 font-pixel text-2xl text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
              >
                {name}
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}

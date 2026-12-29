"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

const elements = [
  { name: "Ranking", href: "/ranking" },
  { name: "Odznaki", href: "/odznaki" },
  { name: "Ludzie", href: "/ludzie" },
];

export default function Nav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);

  const activeHref = elements.find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  )?.href;

  useLayoutEffect(() => {
    const nav = navRef.current;
    const underline = underlineRef.current;
    if (!nav || !underline) return;

    const link = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (!link) {
      underline.style.opacity = "0";
      return;
    }

    const moveUnderline = (animate: boolean) => {
      const width = `${link.offsetWidth}px`;
      const transform = `translateX(${link.offsetLeft}px)`;
      const { style } = underline;
      if (
        style.opacity === "1" &&
        style.width === width &&
        style.transform === transform
      ) {
        return;
      }

      if (!animate) style.transition = "none";
      style.width = width;
      style.transform = transform;
      style.opacity = "1";
      if (!animate) {
        void underline.offsetWidth;
        style.transition = "";
      }
    };

    moveUnderline(underline.style.opacity === "1");

    const observer = new ResizeObserver(() => moveUnderline(false));
    for (const child of nav.querySelectorAll("a")) observer.observe(child);
    return () => observer.disconnect();
  }, [activeHref]);

  return (
    <nav
      ref={navRef}
      aria-label="Główna nawigacja"
      className="relative flex w-fit gap-6 font-pixel text-xl"
    >
      {elements.map(({ name, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === activeHref ? "page" : undefined}
          className="relative py-1 text-muted-foreground transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-muted-foreground after:transition-transform after:duration-300 after:ease-out hover:text-foreground hover:after:scale-x-100 aria-[current=page]:text-foreground aria-[current=page]:after:scale-x-0 motion-reduce:after:transition-none"
        >
          {name}
        </Link>
      ))}

      <span
        ref={underlineRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-0.5 bg-foreground opacity-0 transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
      />
    </nav>
  );
}

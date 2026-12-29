export const navItems = [
  { name: "Ranking", href: "/ranking" },
  { name: "Odznaki", href: "/odznaki" },
  { name: "Ludzie", href: "/ludzie" },
];

export function getActiveHref(pathname: string) {
  return navItems.find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  )?.href;
}

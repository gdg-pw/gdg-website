export const navItems = [
  { name: "Ranking", href: "/ranking" },
  { name: "Badges", href: "/badges" },
  { name: "People", href: "/people" },
];

export function getActiveHref(pathname: string) {
  return navItems.find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  )?.href;
}

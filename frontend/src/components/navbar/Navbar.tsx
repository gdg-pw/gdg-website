import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import Nav from "./Nav";
import { ThemeToggle } from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="border-b-2 border-component-outline bg-background text-foreground">
      <div className="flex h-16 items-center justify-between gap-4 px-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-6">
        <div className="flex items-center gap-3">
          <div className="md:hidden">
            <MobileMenu />
          </div>
          <Logo />
        </div>

        <div className="hidden md:block">
          <Nav />
        </div>

        <div className="flex justify-end">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

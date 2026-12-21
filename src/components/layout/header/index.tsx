import Link from "next/link";
import { Logo } from "../logo";
import { DesktopNavigation } from "./navigation/desktop";
import { HeaderActions } from "./actions";
import MobileNavigation from "./navigation/mobile";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="relative mx-auto flex h-18 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="#hero"
          aria-label="Sebastian Magnucki, back to top"
          className="transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Logo className="w-[62px]" />
        </Link>
        <div className="flex items-center gap-3 sm:gap-8 lg:gap-12">
          <DesktopNavigation />
          <HeaderActions />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}

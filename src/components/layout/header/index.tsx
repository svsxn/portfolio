import Link from "next/link";
import Image from "next/image";
import { DesktopNavigation } from "./navigation/desktop";
import { HeaderActions } from "./actions";
import MobileNavigation from "./navigation/mobile";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="relative mx-auto flex h-18 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="#hero"
          aria-label="Go to hero section"
          className="transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Image src="/logo.svg" alt="Logo" width={62} height={34} priority />
        </Link>
        <div className="flex items-center gap-12">
          <DesktopNavigation />
          <HeaderActions />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}

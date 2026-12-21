import { Logo } from "../logo";
import { Navigation } from "./navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#hero"
          aria-label="Sebastian Magnucki, back to top"
          className="flex min-h-11 shrink-0 items-center rounded-md transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Logo className="w-13 sm:w-15" />
        </a>
        <Navigation />
      </div>
    </header>
  );
}

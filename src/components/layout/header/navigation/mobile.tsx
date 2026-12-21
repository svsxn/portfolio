import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { externalLinks, navigationItems } from "@/data/header";

export function MobileNavigation({ current }: { current: string }) {
  const panel = useRef<HTMLDivElement>(null);

  function close() {
    panel.current?.hidePopover?.();
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <div
      className="group md:hidden"
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          close();
      }}
    >
      <button
        type="button"
        popoverTarget="mobile-navigation"
        aria-label="Navigation menu"
        className="grid size-11 place-items-center rounded-full transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <Menu
          aria-hidden="true"
          className="size-5 group-has-[:popover-open]:hidden"
        />
        <X
          aria-hidden="true"
          className="hidden size-5 group-has-[:popover-open]:block"
        />
      </button>
      <div
        ref={panel}
        id="mobile-navigation"
        role="group"
        aria-label="Mobile navigation"
        popover="auto"
        className="fixed inset-auto top-20 right-4 m-0 max-h-[calc(100dvh-6rem)] w-[calc(100%-2rem)] max-w-sm overflow-y-auto overscroll-contain rounded-3xl border bg-card p-3 text-card-foreground shadow-xl motion-safe:open:animate-in motion-safe:open:fade-in motion-safe:open:slide-in-from-top-2 sm:right-6 landscape:grid-cols-2 landscape:open:grid"
      >
        {navigationItems.map(({ label, href, icon: Icon }) => (
          <a
            key={href}
            href={href}
            onClick={close}
            aria-current={href === current ? "location" : undefined}
            className="flex min-h-14 items-center gap-4 rounded-2xl px-4 font-medium transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-ring aria-[current]:bg-primary/10 aria-[current]:text-primary"
          >
            <Icon aria-hidden="true" className="size-5 text-primary" />
            {label}
            {href === current && (
              <span
                aria-hidden="true"
                className="ml-auto size-2 rounded-full bg-primary"
              />
            )}
          </a>
        ))}
        <div className="col-span-full mt-2 flex border-t pt-2">
          {externalLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
              {label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

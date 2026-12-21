"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { ModeToggle } from "@/components/theme/mode-toggle";
import { externalLinks, navigationItems } from "@/data/header";
import { MobileNavigation } from "./mobile";

function useCurrentSection() {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const sections = navigationItems.map(({ href }) =>
      document.querySelector(href),
    );
    function update() {
      const threshold = Math.max(96, window.innerHeight * 0.3);
      const section = sections.findLast(
        (element) =>
          element && element.getBoundingClientRect().top <= threshold,
      );
      setCurrent(section ? `#${section.id}` : "");
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return current;
}

export function Navigation() {
  const current = useCurrentSection();
  return (
    <nav
      aria-label="Main navigation"
      className="flex items-center gap-1 md:gap-4 lg:gap-8"
    >
      <div className="hidden items-center gap-1 md:flex">
        {navigationItems
          .filter(({ href }) => href !== "#contact")
          .map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={current === href ? "location" : undefined}
              className="flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current]:bg-primary/10 aria-[current]:text-primary"
            >
              {label}
            </a>
          ))}
      </div>
      <div className="flex items-center">
        <div className="hidden md:flex">
          {externalLinks.map(({ href, label, icon }) => (
            <a
              key={href}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span
                aria-hidden="true"
                className="size-4.5 bg-current mask-contain mask-center mask-no-repeat"
                style={{ maskImage: `url(${icon})` }}
              />
            </a>
          ))}
        </div>
        <ModeToggle />
      </div>
      <a
        href="#contact"
        aria-current={current === "#contact" ? "location" : undefined}
        className="group inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current]:ring-2 aria-[current]:ring-primary/40 aria-[current]:ring-offset-2 aria-[current]:ring-offset-background sm:px-5"
      >
        Contact
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      </a>
      <MobileNavigation current={current} />
    </nav>
  );
}

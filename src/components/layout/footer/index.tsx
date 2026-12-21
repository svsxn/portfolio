import { ArrowUp, ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/data/contact";
import { navigationItems } from "@/data/header";
import { Logo } from "../logo";

const headingStyle =
  "mb-3 text-xs font-bold tracking-[0.16em] text-primary uppercase";
const linkStyle =
  "group flex min-h-11 w-fit items-center gap-2 rounded-sm text-sm font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default function Footer() {
  return (
    <footer className="border-t bg-card bg-bottom-left bg-no-repeat md:bg-[url('/decorations/bow.svg')]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 py-10 md:grid-cols-[2fr_1fr_1fr] md:py-14">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-4">
              <Logo className="w-13 shrink-0 sm:w-15" />
              <div className="border-l pl-4">
                <p className="text-base font-bold tracking-tight sm:text-lg">
                  Sebastian Magnucki
                </p>
                <p className="text-sm text-muted-foreground">
                  Full-stack developer
                </p>
              </div>
            </div>
            <p className="mt-5 flex items-center gap-2.5 text-sm text-muted-foreground">
              <span
                aria-hidden="true"
                className="ml-1 size-2 rounded-full bg-primary ring-4 ring-primary/10"
              />
              Available for freelance projects
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className={headingStyle}>Explore</h2>
            <ul>
              {navigationItems.map(({ label, href }) => (
                <li key={href}>
                  <a className={linkStyle} href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={headingStyle}>Connect</h2>
            <ul>
              {socialLinks.map(({ id, name, icon, href }) => (
                <li key={id}>
                  <a
                    className={linkStyle}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span
                      aria-hidden="true"
                      className="size-4 shrink-0 bg-current mask-contain mask-center mask-no-repeat"
                      style={{ maskImage: `url(${icon})` }}
                    />
                    {name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t py-5">
          <p className="text-xs leading-relaxed text-muted-foreground">
            © {new Date().getFullYear()} Sebastian Magnucki
          </p>
          <a
            href="#hero"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full text-sm font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span className="max-sm:sr-only">Back to top</span>
            <span className="grid size-11 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUp
                aria-hidden="true"
                className="size-5 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { socialLinks } from "@/data/contact";
import { navItems } from "@/data/header";
import { FooterBackground } from "./background";

export default function Footer() {
  return (
    <footer className="mt-32 border-t bg-card">
      <div className="relative isolate mx-auto flex h-full flex-col justify-between gap-10 px-6 py-8 md:max-w-6xl">
        <FooterBackground />
        <div className="z-10 flex w-full justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-8">
              <Link
                href="#hero"
                aria-label="Go to hero section"
                className="transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Image
                  src="/logo.svg"
                  alt="Logo"
                  width={84}
                  height={46}
                  priority
                />
              </Link>
              <Separator orientation="vertical" />
              <div className="flex flex-col gap-1">
                <span className="text-xl font-semibold">
                  Sebastian Magnucki
                </span>
                <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                  Full-stack developer
                </span>
              </div>
            </div>
            <p className="max-w-98 text-muted-foreground">
              I build modern web applications with a focus on reliability,
              performance, and great user experience.
            </p>
            <div className="flex w-fit items-center gap-2 rounded-full border bg-background/85 px-4 py-2.5 text-xs font-medium text-foreground/90 shadow-xl backdrop-blur-md">
              <span className="size-2 shrink-0 rounded-full bg-primary shadow-[0_0_12px_--alpha(var(--primary)/80%)]" />
              <span className="whitespace-nowrap">
                Available for freelance projects
              </span>
            </div>
          </div>
          <div className="flex gap-10">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Navigation
              </span>
              <div className="flex flex-col gap-2 pr-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <Separator orientation="vertical" />
            <div className="flex flex-col gap-4">
              <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Let&apos;s connect
              </span>
              <ul className="space-y-2">
                {socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-fit items-center gap-1.5 rounded-md border bg-background/70 px-3 py-2 text-xs font-medium text-muted-foreground transition-[color,border-color,background-color] duration-200 hover:border-primary/35 hover:bg-primary/10 hover:text-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mr-1 size-4 shrink-0 bg-current mask-contain mask-center mask-no-repeat transition-[background-color] duration-200 group-hover:bg-primary"
                        style={{
                          maskImage: `url("${social.icon}")`,
                          WebkitMaskImage: `url("${social.icon}")`,
                        }}
                      />
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="flex justify-between border-t pt-6 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Sebastian Magnucki. All rights
            reserved.
          </p>
          <div className="flex items-center gap-2">
            <span>Privacy Policy</span>
            <div className="size-1 rounded-full bg-muted-foreground" />
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { FooterBackground } from "./background";
import { FooterNavigation } from "./navigation";
import { FooterSocials } from "./socials";
import { FooterBadge } from "./badge";

export default function Footer() {
  return (
    <footer className="mt-32 border-t bg-card">
      <div className="relative isolate mx-auto flex h-full flex-col justify-between gap-10 px-6 py-8 md:max-w-6xl">
        <FooterBackground />
        <div className="z-10 flex w-full flex-col justify-between gap-y-8 md:flex-row">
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
            <FooterBadge />
          </div>
          <div className="flex h-fit gap-10">
            <FooterNavigation />
            <Separator aria-hidden="true" orientation="vertical" />
            <FooterSocials />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-y-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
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

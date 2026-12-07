import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Link from "next/link";
import { FooterBadge } from "./badge";

export function FooterBrand() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-8">
        <Link
          href="#hero"
          aria-label="Go to hero section"
          className="transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Image src="/logo.svg" alt="Logo" width={84} height={46} priority />
        </Link>
        <Separator orientation="vertical" />
        <div className="flex flex-col gap-1">
          <span className="text-xl font-semibold">Sebastian Magnucki</span>
          <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            Full-stack developer
          </span>
        </div>
      </div>
      <FooterBadge />
    </div>
  );
}

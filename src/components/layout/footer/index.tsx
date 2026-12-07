import { FooterBackground } from "./background";
import { FooterLinks } from "./links";
import { FooterBottom } from "./bottom";
import { FooterBrand } from "./brand";

export default function Footer() {
  return (
    <footer className="mt-32 overflow-hidden border-t bg-card">
      <div className="relative isolate mx-auto flex h-full flex-col justify-between gap-10 px-6 py-8 md:max-w-6xl">
        <FooterBackground />
        <div className="z-10 flex w-full flex-col justify-between gap-y-8 md:flex-row">
          <FooterBrand />
          <FooterLinks />
        </div>
        <div className="relative z-10">
          <FooterBottom />
        </div>
      </div>
    </footer>
  );
}

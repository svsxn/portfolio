import { Separator } from "@/components/ui/separator";
import { FooterNavigation } from "./navigation";
import { FooterSocials } from "./socials";

export function FooterLinks() {
  return (
    <div className="flex h-fit gap-10">
      <FooterNavigation />
      <Separator aria-hidden="true" orientation="vertical" />
      <FooterSocials />
    </div>
  );
}

import { LucideIcon } from "lucide-react";
import Link from "next/link";

type Props = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
};

export default function SocialLink({ label, href, icon: Icon }: Props) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2"
    >
      <Icon className="" aria-hidden="true" size={16} color="var(--primary)" />
      <span className="text-muted-foreground text-xs">{label}</span>
    </Link>
  );
}

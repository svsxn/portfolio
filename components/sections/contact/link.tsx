import SvgIcon from "@/components/svg-icon";
import { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  name: string;
  href: string;
  icon: string;
};

export default function SocialLink({ name, href, icon }: Props) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors"
    >
      <SvgIcon path={icon} size={14} />
      <span className="text-xs">{name}</span>
    </Link>
  );
}

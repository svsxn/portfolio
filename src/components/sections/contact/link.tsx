import SvgIcon from "../../svg-icon";

type Props = {
  name: string;
  href: string;
  icon: string;
};

export default function SocialLink({ name, href, icon }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
    >
      <SvgIcon path={icon} size={14} />
      <span className="text-xs">{name}</span>
    </a>
  );
}

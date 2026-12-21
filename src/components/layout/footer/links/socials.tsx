import { socialLinks } from "@/data/contact";

export function FooterSocials() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-3 w-0.5 rounded-full bg-primary"
        />
        <h3 className="text-[11px] font-semibold tracking-[0.15em] text-muted-foreground uppercase">
          Connect
        </h3>
      </div>
      <ul className="ml-2 flex gap-3">
        {socialLinks.map((social) => (
          <li key={social.id}>
            <a
              href={social.href}
              aria-label={social.name}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex size-8 items-center justify-center rounded-md border bg-background/70 text-xs font-medium transition-[border-color,background-color] duration-200 hover:border-primary/35 hover:bg-primary/10"
            >
              <span
                aria-hidden="true"
                className="size-4 shrink-0 bg-current mask-contain mask-center mask-no-repeat transition-[background-color] duration-200 group-hover:bg-primary"
                style={{
                  maskImage: `url("${social.icon}")`,
                  WebkitMaskImage: `url("${social.icon}")`,
                }}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

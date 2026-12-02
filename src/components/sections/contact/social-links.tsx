import { socialLinks } from "@/data/contact";

export function ContactSocialLinks() {
  return (
    <div className="mt-6 flex flex-col items-center gap-4 border-t pt-8 sm:flex-row sm:gap-10">
      <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        Let&apos;s connect
      </span>
      <ul className="flex gap-3 sm:gap-4">
        {socialLinks.map((social) => (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1.5 rounded-md border bg-background/70 px-3 py-2 text-xs font-medium text-muted-foreground transition-[color,border-color,background-color] duration-200 hover:border-primary/35 hover:bg-primary/10 hover:text-foreground"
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
  );
}

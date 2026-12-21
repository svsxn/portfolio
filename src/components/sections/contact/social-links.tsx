import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/data/contact";

export function ContactSocialLinks() {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-md sm:p-8">
      <h3 className="text-xl font-semibold tracking-tight">Get in touch</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Send a project brief on Upwork or message me on Instagram.
      </p>
      <ul className="mt-5 grid gap-2">
        {socialLinks.map((social) => (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex min-h-12 items-center gap-3 rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                social.id === "upwork"
                  ? "bg-primary text-primary-foreground hover:bg-primary/95"
                  : "border bg-background hover:bg-accent"
              }`}
            >
              <span
                aria-hidden="true"
                className="size-4 bg-current mask-contain mask-center mask-no-repeat"
                style={{ maskImage: `url("${social.icon}")` }}
              />
              {social.name}
              <ArrowUpRight
                aria-hidden="true"
                className="ml-auto size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

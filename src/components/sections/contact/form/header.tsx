import { MailIcon } from "lucide-react";

export default function ContactFormHeader() {
  return (
    <div className="flex gap-6">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
        <MailIcon aria-hidden="true" className="size-6" />
      </div>
      <div>
        <h3 className="font-semibold">Let&apos;s talk about your project</h3>
        <p className="text-sm text-muted-foreground">
          Tell me a little about what you&apos;re building.
        </p>
      </div>
    </div>
  );
}

import type { ContactState } from "@/lib/contact/delivery";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  previous?: Extract<ContactState, { status: "error" }>;
  showError: boolean;
};

export function ContactFormFields({ previous, showError }: Props) {
  const invalid = showError ? previous?.field : undefined;
  const feedback = (
    <p
      id="contact-error"
      role="alert"
      className="text-sm font-medium text-red-700 dark:text-red-300"
    >
      {previous?.error}
    </p>
  );
  const inputStyle =
    "h-12 scroll-mt-24 rounded-xl border-muted-foreground/75 bg-background px-3";
  function field(name: "name" | "email" | "message") {
    return {
      id: name,
      name,
      required: true,
      defaultValue: previous?.values[name] ?? "",
      "aria-invalid": invalid === name,
      "aria-describedby": invalid === name ? "contact-error" : undefined,
    };
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="min-w-0 space-y-2.5">
        <Label htmlFor="name">Your name</Label>
        <Input
          {...field("name")}
          type="text"
          autoComplete="name"
          maxLength={100}
          pattern=".*\S.*"
          title="Enter your name"
          className={inputStyle}
        />
        {invalid === "name" && feedback}
      </div>
      <div className="min-w-0 space-y-2.5">
        <Label htmlFor="email">Email address</Label>
        <Input
          {...field("email")}
          type="email"
          autoComplete="email"
          maxLength={254}
          className={inputStyle}
        />
        {invalid === "email" && feedback}
      </div>
      <div className="space-y-2.5 sm:col-span-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          {...field("message")}
          placeholder="What can I help with?"
          aria-describedby={
            invalid === "message" ? "contact-error" : "message-hint"
          }
          minLength={10}
          maxLength={5000}
          className="max-h-80 min-h-36 resize-y scroll-mt-24 rounded-xl border-muted-foreground/75 bg-background p-3"
        />
        {invalid === "message" ? (
          feedback
        ) : (
          <p id="message-hint" className="text-xs text-muted-foreground">
            10 to 5,000 characters
          </p>
        )}
      </div>
    </div>
  );
}

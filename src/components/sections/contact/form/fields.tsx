import type { ContactState } from "@/lib/contact/delivery";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactFormFields({ state }: { state: ContactState }) {
  const previous = state.status === "error" ? state : undefined;
  function field(name: "name" | "email" | "message") {
    const invalid = previous?.field === name;
    return {
      id: name,
      name,
      defaultValue: previous?.values[name] ?? "",
      "aria-invalid": invalid,
      "aria-describedby": invalid ? "contact-error" : undefined,
    };
  }

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name">Your name</Label>
        <Input
          {...field("name")}
          type="text"
          placeholder="John Doe"
          autoComplete="name"
          required
          maxLength={100}
          className="h-11 border-muted-foreground/75 bg-background"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Your email</Label>
        <Input
          {...field("email")}
          type="email"
          placeholder="john@example.com"
          autoComplete="email"
          required
          maxLength={254}
          className="h-11 border-muted-foreground/75 bg-background"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Your message</Label>
        <Textarea
          {...field("message")}
          placeholder="Tell me about your project…"
          aria-describedby={
            previous?.field === "message"
              ? "message-hint contact-error"
              : "message-hint"
          }
          required
          minLength={10}
          maxLength={5000}
          className="min-h-32 resize-y border-muted-foreground/75 bg-background"
        />
        <p id="message-hint" className="text-xs text-muted-foreground">
          10 to 5,000 characters
        </p>
      </div>
    </div>
  );
}

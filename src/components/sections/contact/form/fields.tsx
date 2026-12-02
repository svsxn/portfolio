import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactFormFields() {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name">Your name</Label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="John Doe"
          autoComplete="name"
          required
          maxLength={100}
          className="border-border/70 bg-background/70"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Your email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="john@example.com"
          autoComplete="email"
          required
          maxLength={254}
          className="border-border/70 bg-background/70"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Your message</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell me about your project..."
          required
          minLength={10}
          maxLength={5000}
          className="min-h-32 resize-y border-border/70 bg-background/70"
        />
      </div>
    </div>
  );
}

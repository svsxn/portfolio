import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SendIcon } from "lucide-react";

export default function Form() {
  return (
    <FieldGroup className="mt-8">
      <Field>
        <FieldLabel htmlFor="name" className="text-xs">
          Your name
        </FieldLabel>
        <Input
          id="name"
          autoComplete="off"
          placeholder="John Doe"
          className="h-10 rounded-md bg-background! px-3.5 placeholder:text-muted-foreground/70"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="email" className="text-xs">
          Your email
        </FieldLabel>
        <Input
          id="email"
          type="email"
          autoComplete="off"
          placeholder="john@example.com"
          className="h-10 rounded-md bg-background! px-3.5 placeholder:text-muted-foreground/70"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="message" className="text-xs">
          Your message
        </FieldLabel>
        <Textarea
          id="message"
          placeholder="Tell me about your project..."
          className="h-32 rounded-md bg-background! px-3.5 placeholder:text-muted-foreground/70"
        />
      </Field>
      <Field orientation="horizontal">
        <Button
          size="sm"
          className="group h-11 w-full rounded-md border-none px-5 font-bold transition-all duration-300 hover:-translate-y-0.5 hover:brightness-115 sm:h-10"
        >
          Send message
          <SendIcon className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </Field>
    </FieldGroup>
  );
}

import { LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactFormFooter({ pending }: { pending: boolean }) {
  return (
    <div className="space-y-3">
      <Button
        type="submit"
        disabled={pending}
        className="h-12 w-full rounded-xl font-semibold"
      >
        {pending ? "Sending…" : "Send message"}
        {pending ? (
          <LoaderCircle
            aria-hidden="true"
            className="motion-safe:animate-spin"
          />
        ) : (
          <Send aria-hidden="true" />
        )}
      </Button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        I use Resend to receive your message. Please don’t include sensitive
        information.
      </p>
    </div>
  );
}

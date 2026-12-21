import { LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactFormFooter({ pending }: { pending: boolean }) {
  return (
    <div className="space-y-3">
      <Button
        type="submit"
        disabled={pending}
        className="h-12 w-full font-semibold"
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
        Your details go to Sebastian via Resend for a reply. Please don’t
        include sensitive information.
      </p>
    </div>
  );
}

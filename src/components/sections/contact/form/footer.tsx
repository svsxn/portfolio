import { Lock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactFormFooter() {
  return (
    <div className="space-y-4">
      <Button type="submit" className="h-11 w-full font-semibold">
        Send message
        <Send aria-hidden="true" className="ml-1 size-4" />
      </Button>
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <Lock aria-hidden="true" className="size-3.5 shrink-0" />
        Your information is never shared with third parties.
      </p>
    </div>
  );
}

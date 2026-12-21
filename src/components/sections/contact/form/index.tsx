"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from "react";
import type { ContactState } from "@/lib/contact/delivery";
import { sendMessage } from "./action";
import { ContactFormFields } from "./fields";
import { ContactFormFooter } from "./footer";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, {
    status: "idle",
  });
  const [dismissed, setDismissed] = useState<ContactState>();
  const form = useRef<HTMLFormElement>(null);
  const showFeedback = !pending && state !== dismissed;
  const error = state.status === "error" ? state : undefined;

  useEffect(() => {
    if (state.status === "idle") return;
    const target =
      state.status === "error" && state.field
        ? `#${state.field}`
        : "#contact-status";
    form.current?.querySelector<HTMLElement>(target)?.focus();
  }, [state]);

  return (
    <form
      ref={form}
      action={action}
      aria-label="Project inquiry"
      onInput={(event) => {
        if (
          !error?.field ||
          (event.target as HTMLInputElement).name === error.field
        )
          setDismissed(state);
      }}
      className="space-y-5 rounded-3xl border bg-card p-5 shadow-sm sm:p-8"
    >
      <fieldset disabled={pending} className="min-w-0">
        <legend className="mb-6 text-xl font-bold tracking-tight">
          Send a message
        </legend>
        <label hidden>
          Leave this blank
          <input type="text" name="website" autoComplete="off" tabIndex={-1} />
        </label>
        <ContactFormFields previous={error} showError={showFeedback} />
      </fieldset>
      <div
        id="contact-status"
        role="status"
        tabIndex={-1}
        aria-atomic="true"
        className="scroll-mt-24 rounded-xl text-sm font-medium outline-ring empty:sr-only has-[span]:sr-only"
      >
        {pending && <span className="sr-only">Sending message…</span>}
        {showFeedback && state.status === "sent" && (
          <p className="flex items-start gap-2 rounded-xl bg-primary/10 p-4 text-primary">
            <CircleCheck aria-hidden="true" className="size-5 shrink-0" />
            Message sent. Thanks for getting in touch!
          </p>
        )}
        {showFeedback && error && !error.field && (
          <p className="flex items-start gap-2 rounded-xl bg-destructive/10 p-4">
            <CircleAlert
              aria-hidden="true"
              className="size-5 shrink-0 text-destructive"
            />
            {error.error}
          </p>
        )}
      </div>
      <ContactFormFooter pending={pending} />
    </form>
  );
}

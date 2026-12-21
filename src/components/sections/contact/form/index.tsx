"use client";

import { useActionState } from "react";
import { sendMessage } from "./action";
import { ContactFormFields } from "./fields";
import { ContactFormFooter } from "./footer";
import ContactFormHeader from "./header";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, {
    status: "idle",
  });

  return (
    <form
      action={action}
      aria-label="Project inquiry"
      className="space-y-5 rounded-2xl border bg-card p-5 shadow-md sm:p-8"
    >
      <ContactFormHeader />
      <fieldset disabled={pending}>
        <label hidden>
          Leave this blank
          <input type="text" name="website" autoComplete="off" tabIndex={-1} />
        </label>
        <ContactFormFields state={state} />
      </fieldset>
      <ContactFormFooter pending={pending} />
      <div
        role="status"
        aria-atomic="true"
        className="text-sm font-medium empty:sr-only"
      >
        {!pending && state.status === "sent" && (
          <p className="text-primary">Thanks! Your message has been sent.</p>
        )}
        {!pending && state.status === "error" && (
          <p id="contact-error">{state.error}</p>
        )}
      </div>
    </form>
  );
}

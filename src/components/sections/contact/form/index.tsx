import { ContactFormFields } from "./fields";
import { ContactFormFooter } from "./footer";
import ContactFormHeader from "./header";

type Props = {
  action?: (formData: FormData) => void | Promise<void>;
};

export function ContactForm({ action }: Props) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/60 p-6 shadow-md sm:p-8">
      <form action={action} className="space-y-6">
        <ContactFormHeader />
        <ContactFormFields />
        <ContactFormFooter />
      </form>
    </div>
  );
}

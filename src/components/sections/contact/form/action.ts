"use server";

import { headers } from "next/headers";
import { deliverContact, type ContactState } from "@/lib/contact/delivery";

export async function sendMessage(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  const request = await headers();
  const client = process.env.VERCEL
    ? request.get("x-vercel-forwarded-for")?.split(",")[0].trim()
    : null;
  return deliverContact(form, client || "local");
}

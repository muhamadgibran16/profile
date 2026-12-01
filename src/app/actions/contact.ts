"use server";

import { headers } from "next/headers";

import { isRateLimited } from "@/lib/rate-limit";
import { type ContactFieldErrors, contactSchema, toFieldErrors } from "@/lib/validations/contact";
import { sendContactEmail } from "@/services/contact.service";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      error: "invalid" | "not_configured" | "rate_limited" | "send_failed";
      fieldErrors?: ContactFieldErrors;
    };

export type ContactPayload = Record<string, unknown> & {
  // Anti-spam: field jebakan yang harus kosong & waktu mulai mengisi formulir.
  website?: string;
  startedAt?: number;
  locale?: string;
};

const MIN_FILL_MS = 3_000;

export async function submitContact(
  _previous: ContactState,
  payload: ContactPayload,
): Promise<ContactState> {
  // Bot terdeteksi: pura-pura berhasil agar tidak memancing percobaan ulang.
  const tooFast = !payload.startedAt || Date.now() - payload.startedAt < MIN_FILL_MS;
  if (payload.website || tooFast) return { status: "success" };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(`contact:${ip}`, 5, 10 * 60_000)) {
    return { status: "error", error: "rate_limited" };
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return { status: "error", error: "invalid", fieldErrors: toFieldErrors(parsed.error) };
  }

  const result = await sendContactEmail(parsed.data, payload.locale === "en" ? "en" : "id");
  if (!result.ok) return { status: "error", error: result.reason };

  return { status: "success" };
}

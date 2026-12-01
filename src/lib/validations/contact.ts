import { z } from "zod";

// Dipakai di browser (validasi instan) dan di server (Server Action).
// Pesan error berupa kode; teksnya diterjemahkan lewat kamus (contact.form.errors).
export const CONTACT_SERVICES = [
  "website",
  "landing",
  "erp",
  "pos",
  "custom",
  "digital",
  "other",
] as const;
export const CONTACT_BUDGETS = ["lt5", "5to15", "15to50", "gt50", "unsure"] as const;

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  message: { min: 20, max: 2000 },
} as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "required")
    .min(CONTACT_LIMITS.name.min, "too_short")
    .max(CONTACT_LIMITS.name.max, "too_long"),
  email: z.string().trim().min(1, "required").pipe(z.email("invalid_email")),
  whatsapp: z
    .string()
    .trim()
    .regex(/^$|^\+?[0-9][0-9\s-]{7,19}$/, "invalid_phone"),
  service: z.enum(CONTACT_SERVICES, "required"),
  budget: z.union([z.enum(CONTACT_BUDGETS), z.literal("")]),
  message: z
    .string()
    .trim()
    .min(1, "required")
    .min(CONTACT_LIMITS.message.min, "too_short")
    .max(CONTACT_LIMITS.message.max, "too_long"),
  consent: z.literal(true, "consent_required"),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type ContactErrorCode =
  "required" | "too_short" | "too_long" | "invalid_email" | "invalid_phone" | "consent_required";
export type ContactFieldErrors = Partial<Record<ContactField, ContactErrorCode>>;

const ERROR_CODES = new Set<string>([
  "required",
  "too_short",
  "too_long",
  "invalid_email",
  "invalid_phone",
  "consent_required",
]);

// Satu kode error per field (issue pertama).
export function toFieldErrors(error: z.ZodError): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as ContactField;
    if (errors[field]) continue;
    errors[field] = (
      ERROR_CODES.has(issue.message) ? issue.message : "required"
    ) as ContactErrorCode;
  }
  return errors;
}

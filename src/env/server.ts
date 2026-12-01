import "server-only";

import { z } from "zod";

// Variabel rahasia (DATABASE_URL, API key, dll.). Import dari Client Component akan gagal saat build.
const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  // DATABASE_URL: z.url(),
  // Formulir kontak (Resend). Opsional: tanpa ini formulir menampilkan pesan "belum aktif".
  RESEND_API_KEY: z.string().min(1).optional(),
  CONTACT_TO_EMAIL: z.email().optional(),
  CONTACT_FROM_EMAIL: z.string().min(1).default("Website <onboarding@resend.dev>"),
});

export const serverEnv = serverSchema.parse(process.env);

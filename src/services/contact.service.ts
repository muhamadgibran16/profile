import "server-only";

import { siteConfig } from "@/config/site";
import { serverEnv } from "@/env/server";
import { getDictionary } from "@/i18n/get-dictionary";
import type { ContactInput } from "@/lib/validations/contact";

export type SendResult = { ok: true } | { ok: false; reason: "not_configured" | "send_failed" };

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!,
  );

// Email ke pemilik situs selalu dalam bahasa Indonesia; bahasa pengirim dicantumkan.
export async function sendContactEmail(input: ContactInput, locale: string): Promise<SendResult> {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = serverEnv;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) return { ok: false, reason: "not_configured" };

  const t = getDictionary("id");
  const service =
    input.service === "other" ? t.contact.form.other : t.services.items[input.service].title;
  const budget = input.budget ? t.contact.form.budgets[input.budget] : "-";

  const rows: [string, string][] = [
    ["Nama", input.name],
    ["Email", input.email],
    ["WhatsApp", input.whatsapp || "-"],
    ["Layanan", service],
    ["Anggaran", budget],
    ["Bahasa halaman", locale.toUpperCase()],
  ];

  const text = [...rows.map(([label, value]) => `${label}: ${value}`), "", input.message].join(
    "\n",
  );
  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:14px;color:#0b1324">
      <h2 style="margin:0 0 16px">Pesan baru dari ${escapeHtml(siteConfig.name)}</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="color:#64748b">${label}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin:16px 0 4px;color:#64748b">Pesan:</p>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(input.message)}</p>
    </div>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: input.email,
        subject: `[${siteConfig.name}] ${service} — ${input.name}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Resend gagal:", response.status, await response.text());
      return { ok: false, reason: "send_failed" };
    }
    return { ok: true };
  } catch (error) {
    console.error("Resend gagal:", error);
    return { ok: false, reason: "send_failed" };
  }
}

import "server-only";

// Rate limit sederhana di memori proses. Cukup untuk satu server (VPS/Docker);
// di serverless tiap instance punya memori sendiri — gunakan Redis/Upstash bila perlu lebih ketat.
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

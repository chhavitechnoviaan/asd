// Resolve self-hosted uploads against the configured API origin (GoDaddy compatible).
export function mediaUrl(value) {
  if (!value || typeof value !== "string") return "";
  if (/^(data:image\/|blob:)/i.test(value)) return value;
  if (/^https?:\/\//i.test(value) && !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(value)) return value;
  value=value.replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i, "");
  const configured = (import.meta.env.VITE_API_URL || "http://localhost:8000/api").replace(/\/+$/, "");
  const origin = configured.replace(/\/api$/, "");
  const normalized = value.replace(/\\/g, "/");
  const pathname = normalized.startsWith("/") ? normalized : `/${normalized}`;
  return `${origin}${pathname.startsWith("/api/uploads/") ? pathname : pathname.replace(/^\/uploads\//, "/uploads/")}`;
}

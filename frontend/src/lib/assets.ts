/**
 * Asset resolver. Content (mock data now, PHP API later) stores either:
 *   - a relative asset key, e.g. "products/gpu-1.jpg"   → bundled prototype asset
 *   - an absolute URL / root path, e.g. "/uploads/x.jpg" → returned untouched (admin-uploaded media)
 * Swapping to server-hosted media therefore needs no component changes.
 */
const bundled = import.meta.glob("../assets/images/**/*.{jpg,jpeg,png,svg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const map: Record<string, string> = {};
for (const [k, v] of Object.entries(bundled)) map[k.replace("../assets/images/", "")] = v;

export function resolveAsset(key?: string): string {
  if (!key) return "";
  if (/^(https?:)?\/\//.test(key) || key.startsWith("/") || key.startsWith("data:")) return key;
  return map[key] ?? "";
}

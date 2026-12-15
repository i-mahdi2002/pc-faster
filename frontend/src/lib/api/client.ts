const API_BASE = (import.meta.env.VITE_API_BASE_URL || "/api/v1").replace(/\/$/, "");
const API_ORIGIN = API_BASE.replace(/\/api\/v\d+\/?$/, "");
const CSRF_URL = import.meta.env.VITE_SANCTUM_CSRF_URL || `${API_ORIGIN}/sanctum/csrf-cookie`;
let csrfReady = false;

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;
  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message); this.name = "ApiError"; this.status = status; this.errors = errors;
  }
}
async function ensureCsrf(force = false): Promise<void> {
  if (csrfReady && !force) return;
  const response = await fetch(CSRF_URL, { credentials: "include", headers: { Accept: "application/json" } });
  if (!response.ok) throw new ApiError("دریافت کوکی امنیتی از سرور ناموفق بود.", response.status);
  csrfReady = true;
}
function xsrfToken(): string | undefined {
  const item = document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="));
  return item ? decodeURIComponent(item.slice("XSRF-TOKEN=".length)) : undefined;
}
export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method || "GET").toUpperCase();
  const unsafe = !["GET", "HEAD", "OPTIONS"].includes(method);
  if (unsafe) await ensureCsrf();
  const send = async () => {
    const headers = new Headers(init.headers);
    headers.set("Accept", "application/json");
    if (init.body && !(init.body instanceof FormData)) headers.set("Content-Type", "application/json");
    const token = xsrfToken(); if (token) headers.set("X-XSRF-TOKEN", token);
    return fetch(`${API_BASE}${path.startsWith("/") ? path : `/${path}`}`, { ...init, method, headers, credentials: "include" });
  };
  let response = await send();
  if (unsafe && response.status === 419) { await ensureCsrf(true); response = await send(); }
  if (response.status === 204) return undefined as T;
  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const p = payload as { message?: string; errors?: Record<string, string[]> } | null;
    const validation = p?.errors ? Object.values(p.errors).flat().join(" ") : "";
    throw new ApiError(p?.message || validation || `خطای سرور (${response.status})`, response.status, p?.errors);
  }
  return payload as T;
}

export type BackendRole = { id: number; name: string; slug: string };
export type BackendUser = { id: number; name: string; email: string; is_active: boolean; roles: BackendRole[] };
export type CategoryRecord = { id: number; parent_id: number | null; name: string; slug: string; description: string | null; image_path: string | null; icon: string | null; position: number; is_active: boolean; show_in_menu: boolean; children?: CategoryRecord[] };
export type ProductRecord = { id: number; category_id: number; brand_id: number | null; name: string; slug: string; sku: string; model: string | null; short_description: string | null; description: string | null; price_toman: number; compare_at_price_toman: number | null; status: "draft" | "active" | "archived"; is_featured: boolean; category?: CategoryRecord; images?: { id: number; path: string; alt: string | null; position: number; is_primary: boolean }[]; variants?: { id: number; sku: string; name: string; attributes: Record<string, unknown> | null; price_delta_toman: number; is_active: boolean }[] };
export type Paginated<T> = { data: T[]; current_page: number; last_page: number; per_page: number; total: number; from: number | null; to: number | null };
export const adminApi = {
  login: (email: string, password: string) => apiRequest<{ user: BackendUser }>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  me: () => apiRequest<{ user: BackendUser }>("/auth/me"),
  logout: () => apiRequest<void>("/auth/logout", { method: "POST" }),
  categories: () => apiRequest<CategoryRecord[]>("/admin/categories"),
  createCategory: (data: Partial<CategoryRecord>) => apiRequest<CategoryRecord>("/admin/categories", { method: "POST", body: JSON.stringify(data) }),
  updateCategory: (id: number, data: Partial<CategoryRecord>) => apiRequest<CategoryRecord>(`/admin/categories/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteCategory: (id: number) => apiRequest<void>(`/admin/categories/${id}`, { method: "DELETE" }),
  products: (q = "", page = 1, perPage = 20) => apiRequest<Paginated<ProductRecord>>(`/admin/products?q=${encodeURIComponent(q)}&per_page=${perPage}&page=${page}`),
  createProduct: (data: Partial<ProductRecord>) => apiRequest<ProductRecord>("/admin/products", { method: "POST", body: JSON.stringify(data) }),
  updateProduct: (id: number, data: Partial<ProductRecord>) => apiRequest<ProductRecord>(`/admin/products/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  archiveProduct: (id: number) => apiRequest<void>(`/admin/products/${id}`, { method: "DELETE" }),
  preferences: () => apiRequest<{ global: Record<string, unknown>; personal: Record<string, unknown> }>("/admin/preferences"),
  savePersonalPreferences: (preferences: Record<string, unknown>) => apiRequest("/admin/preferences/personal", { method: "PUT", body: JSON.stringify({ preferences }) }),
  saveGlobalPreferences: (preferences: Record<string, unknown>) => apiRequest("/admin/preferences/global", { method: "PUT", body: JSON.stringify({ preferences }) }),
};

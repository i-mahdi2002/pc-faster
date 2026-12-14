const API_BASE = (import.meta.env.VITE_API_BASE_URL || "/api/v1").replace(/\/$/, "");
let csrfReady = false;

async function ensureCsrf(): Promise<void> {
  if (csrfReady) return;
  const response = await fetch("/sanctum/csrf-cookie", { credentials: "include" });
  if (!response.ok) throw new Error("دریافت توکن CSRF ناموفق بود.");
  csrfReady = true;
}

function xsrfToken(): string | undefined {
  const item = document.cookie.split("; ").find(row => row.startsWith("XSRF-TOKEN="));
  return item ? decodeURIComponent(item.slice("XSRF-TOKEN=".length)) : undefined;
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method || "GET").toUpperCase();
  if (!["GET", "HEAD", "OPTIONS"].includes(method)) await ensureCsrf();
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body && !(init.body instanceof FormData)) headers.set("Content-Type", "application/json");
  const token = xsrfToken();
  if (token) headers.set("X-XSRF-TOKEN", token);
  const response = await fetch(`${API_BASE}${path.startsWith("/") ? path : `/${path}`}`, {
    ...init, method, headers, credentials: "include",
  });
  if (response.status === 204) return undefined as T;
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const message = payload?.message || payload?.errors && Object.values(payload.errors).flat().join(" ") || `خطای سرور (${response.status})`;
    throw new Error(String(message));
  }
  return payload as T;
}

export const adminApi = {
  login: (email: string, password: string) => apiRequest<{ user: unknown }>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  me: () => apiRequest<{ user: unknown }>("/auth/me"),
  logout: () => apiRequest<void>("/auth/logout", { method: "POST" }),
  categories: () => apiRequest<unknown[]>("/admin/categories"),
  createCategory: (data: Record<string, unknown>) => apiRequest("/admin/categories", { method: "POST", body: JSON.stringify(data) }),
  updateCategory: (id: number, data: Record<string, unknown>) => apiRequest(`/admin/categories/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteCategory: (id: number) => apiRequest<void>(`/admin/categories/${id}`, { method: "DELETE" }),
  preferences: () => apiRequest<{ global: Record<string, unknown>; personal: Record<string, unknown> }>("/admin/preferences"),
  savePersonalPreferences: (preferences: Record<string, unknown>) => apiRequest("/admin/preferences/personal", { method: "PUT", body: JSON.stringify({ preferences }) }),
  saveGlobalPreferences: (preferences: Record<string, unknown>) => apiRequest("/admin/preferences/global", { method: "PUT", body: JSON.stringify({ preferences }) }),
};

import type { Availability, Product } from "@/data/types";

const fa = new Intl.NumberFormat("fa-IR");
export const faNum = (n: number) => fa.format(n);

export function finalPrice(p: Pick<Product, "price" | "discountPercent">) {
  return p.discountPercent ? Math.round((p.price * (100 - p.discountPercent)) / 100 / 1000) * 1000 : p.price;
}

export const availabilityLabel: Record<Availability, string> = {
  "in-stock": "موجود",
  "low-stock": "تعداد محدود",
  "out-of-stock": "ناموجود",
  preorder: "پیش‌سفارش",
};

export const availabilityTone: Record<Availability, string> = {
  "in-stock": "text-emerald-600",
  "low-stock": "text-amber-600",
  "out-of-stock": "text-rose-500",
  preorder: "text-violet-600",
};

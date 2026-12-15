# PC FASTER Frontend

React 19 + TypeScript + Vite + Tailwind CSS 4. رابط فارسی RTL فروشگاه و پنل مدیریت.

## اجرای محلی

```bash
npm install
cp .env.example .env.local
npm run dev
```

تنظیمات API در `.env.local`:

```dotenv
VITE_API_BASE_URL=/api/v1
VITE_SANCTUM_CSRF_URL=
```

در توسعه، Vite درخواست‌های `/api` و `/sanctum` را به `http://127.0.0.1:8000` proxy می‌کند. اگر Laravel در مبدأ دیگری اجرا می‌شود، `VITE_API_BASE_URL` و `VITE_SANCTUM_CSRF_URL` را با URL واقعی تنظیم کنید. پیکربندی CORS، `SANCTUM_STATEFUL_DOMAINS` و کوکی نشست باید از قبل در بک‌اند موجود درست باشد؛ فرانت‌اند آن‌ها را تغییر نمی‌دهد.

## فرمان‌های بررسی

```bash
npm run build
npx tsc --noEmit
```

## وضعیت اتصال

- پنل مدیر: ورود/بازیابی نشست/خروج Sanctum، محصولات، دسته‌بندی‌ها و تنظیمات شخصی/سراسری مدیر به APIهای موجود متصل‌اند. طراحی و محدودیت‌ها در `docs/ADMIN_PANEL.md` آمده‌اند.
- فروشگاه عمومی: کاتالوگ موجود در فرانت‌اند داده seed آزمایشی است؛ در بک‌اند فعلی API عمومی محصولات و دسته‌بندی‌ها وجود ندارد.
- ثبت‌نام مشتری، بازیابی رمز، پروفایل/آدرس مشتری، سفارش‌ها، انبار، پرداخت و کوپن تا زمان ارائه API مربوطه غیرفعال یا صرفاً به‌عنوان محدودیت اعلام شده‌اند.
- جزئیات کامل endpointها و محدودیت‌ها در `docs/API_INTEGRATION.md` آمده است.

## امنیت

ورود و نشست از کوکی‌های Laravel Sanctum با `credentials: include` و CSRF استفاده می‌کند. رمز عبور و توکن نشست در LocalStorage ذخیره نمی‌شوند. مجوزهای عملیات مدیریتی در سمت سرور و توسط middleware لاراول بررسی می‌شوند.

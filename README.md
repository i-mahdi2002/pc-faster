# PC FASTER — Local development foundation

این بسته فاز اجرایی معماری نهایی است: فرانت‌اند فعلی React حفظ شده، پنل مدیریت توسعه یافته، ساختار دسته‌بندی فروشگاه بر مبنای هدر مدل‌سازی شده و لایه اولیه Laravel/MySQL برای اتصال امن آماده شده است.

## ساختار

- `frontend/` — فروشگاه React + TypeScript + Vite و پنل مدیریت RTL
- `backend/` — سورس لایه Laravel شامل مدل‌ها، API، Migration، Seeder و مستندات امنیت
- `docs/` — تصمیم‌های معماری، نصب و طرح دیتابیس

## اجرای فرانت‌اند

در ترمینال:

```powershell
cd frontend
copy .env.example .env
npm install
npm run dev
```

فروشگاه: `http://localhost:5173/`
پنل: `http://localhost:5173/#/admin`

## راه‌اندازی Laravel و MySQL با XAMPP

راهنمای گام‌به‌گام در `backend/README.md` قرار دارد. سورس بک‌اند به‌صورت بسته لایه برنامه تحویل شده و پوشه `vendor` یا کلید محرمانه تولیدشده را شامل نمی‌شود؛ وابستگی‌ها باید با Composer روی سیستم خودت نصب شوند.

### ساخت دیتابیس و کاربر محدود

در phpMyAdmin با حساب مدیر دیتابیس اجرا کن (رمز قوی و منحصربه‌فرد جایگزین شود):

```sql
CREATE DATABASE pc_faster CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'pc_faster_app'@'localhost' IDENTIFIED BY 'REPLACE_WITH_LONG_RANDOM_APP_PASSWORD';
CREATE USER 'pc_faster_migrate'@'localhost' IDENTIFIED BY 'REPLACE_WITH_DIFFERENT_LONG_MIGRATION_PASSWORD';
GRANT SELECT, INSERT, UPDATE, DELETE ON pc_faster.* TO 'pc_faster_app'@'localhost';
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, REFERENCES, DROP ON pc_faster.* TO 'pc_faster_migrate'@'localhost';
FLUSH PRIVILEGES;
```

حساب برنامه فقط مجوزهای DML دارد. برای اجرای Migrationها موقتاً DB_USERNAME و DB_PASSWORD را به حساب `pc_faster_migrate` تغییر بده؛ بعد از اجرای Migrationها، مقادیر حساب `pc_faster_app` را برگردان. رمز این دو حساب باید متفاوت باشد.

## وضعیت فعلی و محدودیت‌های شفاف

- دسته‌بندی درختی، جستجو، افزودن، ویرایش، مخفی‌سازی و حذف محافظت‌شده در پیش‌نمایش مرورگر کار می‌کند.
- تنظیمات ظاهری پنل شامل پوسته، اندازه متن، تراکم، رنگ، گردی، منو و ویجت‌ها در پیش‌نمایش مرورگر ذخیره می‌شود.
- حالت‌های «سراسری» و «شخصی» در UI تفکیک شده‌اند؛ ذخیره دائمی در MySQL پس از راه‌اندازی Laravel و اتصال صفحه به API انجام می‌شود.
- آمار داشبورد و سفارش‌ها فعلاً نمونه هستند و صریحاً به‌عنوان داده واقعی فروش معرفی نشده‌اند.
- ورود مدیر، نقش‌ها و مجوزها، API دسته و محصول و تنظیمات در لایه Laravel تعریف شده‌اند؛ تا زمانی که runtime ساخته، Migration اجرا و React به endpointها متصل نشود، پنل را نباید عملیاتی یا امنِ آماده انتشار دانست.
- محصولات فعلی فرانت‌اند داده اولیه/نمونه هستند؛ قبل از فروش باید نام، قیمت، موجودی، تصاویر، SKU و مجوز استفاده از تصاویر بررسی و تأیید شوند.

## اعتبارسنجی

خروجی نهایی این بسته باید در سیستم مقصد با `npm install` و `npm run build` بررسی شود. این محیط به نصب کامل وابستگی‌های npm دسترسی نداشت؛ بنابراین Build نهایی در اینجا تأیید نشده است. برای نصب محلی، راهنمای `docs/LOCAL_SETUP.md` را دنبال کن.

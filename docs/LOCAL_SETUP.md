# راه‌اندازی PC FASTER روی Windows + XAMPP

## پیش‌نیازها
- XAMPP با PHP 8.2 یا بالاتر و MySQL
- Composer 2
- Node.js LTS و npm
- فعال بودن `pdo_mysql`, `openssl`, `mbstring`, `fileinfo`, `curl`, `zip` در PHP

## مرحله ۱ — دیتابیس
1. XAMPP Control Panel را باز کن و Apache و MySQL را اجرا کن.
2. در `http://localhost/phpmyadmin` دیتابیس `pc_faster` با `utf8mb4_unicode_ci` بساز.
3. در تب SQL phpMyAdmin، دو کاربر جدا بساز؛ حساب برنامه فقط مجوزهای معمول و حساب مهاجرت فقط برای اجرای Migrationها دسترسی DDL دارد:

```sql
CREATE USER 'pc_faster_app'@'localhost' IDENTIFIED BY 'REPLACE_WITH_LONG_RANDOM_APP_PASSWORD';
CREATE USER 'pc_faster_migrate'@'localhost' IDENTIFIED BY 'REPLACE_WITH_DIFFERENT_LONG_MIGRATION_PASSWORD';
GRANT SELECT, INSERT, UPDATE, DELETE ON pc_faster.* TO 'pc_faster_app'@'localhost';
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, REFERENCES, DROP ON pc_faster.* TO 'pc_faster_migrate'@'localhost';
FLUSH PRIVILEGES;
```
از root در `.env` استفاده نکن و رمزهای دو حساب را متفاوت انتخاب کن.

## مرحله ۲ — Laravel
1. در ریشه پروژه اجرا کن: `composer create-project laravel/laravel backend-runtime "^12.0"`
2. وارد `backend-runtime` شو و اجرا کن: `composer require laravel/sanctum "^4.0"`
3. Migrationهای پیش‌فرض Laravel را که جداول `users`, `sessions`, `cache`, `jobs` می‌سازند حذف کن؛ Migration یکپارچه PC FASTER این جداول را ایجاد می‌کند.
4. فایل‌های `backend/app`, `backend/bootstrap/app.php`, `backend/routes`, `backend/database` را به runtime منتقل و فایل‌های متناظر را جایگزین کن.
5. `backend/.env.example` را به `backend-runtime/.env` کپی کن و اطلاعات MySQL را وارد کن. `APP_DEBUG=true` فقط برای لوکال باشد.
6. Sanctum config و migration را منتشر کن: `php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"`. Migration جدول `personal_access_tokens` را نگه دار.
7. برای اجرای Migrationها موقتاً DB user را روی `pc_faster_migrate` قرار بده؛ سپس `php artisan key:generate` و `php artisan migrate --seed` را اجرا کن و بعد `.env` را به حساب محدود `pc_faster_app` برگردان.
8. اولین مدیر کل را طبق دستور داخل `backend/README.md` بساز.
9. سرور را اجرا کن: `php artisan serve --host=127.0.0.1 --port=8000`.

## مرحله ۳ — React
1. در ترمینال دوم: `cd frontend`
2. `npm install`
3. `copy .env.example .env`
4. `npm run dev`
5. پنل را در `http://localhost:5173/#/admin` باز کن.

Vite مسیرهای `/api` و `/sanctum` را به Laravel روی پورت ۸۰۰۰ پروکسی می‌کند. در توسعه، hostname را ثابت نگه دار؛ از ترکیب `localhost` و `127.0.0.1` برای یک نشست استفاده نکن.

## وضعیت یکپارچه‌سازی

در این تحویل API client سمت React ایجاد شده، اما هنوز صفحه ورود و عملیات مدیریت دسته‌بندی به درخواست‌های API تبدیل نشده‌اند. این اتصال باید پس از تست Laravel، CSRF، CORS و نشست روی سیستم ویندوز انجام شود. پیش از آن هیچ ادعایی درباره احراز هویت عملیاتی یا ذخیره MySQL در UI مطرح نیست.

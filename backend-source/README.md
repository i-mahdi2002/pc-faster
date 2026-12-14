# بسته سورس بک‌اند Laravel

این پوشه شامل لایه اصلی برنامه PC FASTER مبتنی بر Laravel است و فایل‌های مدل‌ها، کنترلرها، مسیرهای API، Migrationها، Seederها و قالب تنظیمات محیطی را در بر می‌گیرد.

**توجه:** پوشه وابستگی‌های Composer با نام `vendor/` و اطلاعات امنیتی تولیدشده در این بسته قرار ندارند.

## راه‌اندازی محیط اجرایی Laravel در ویندوز

### ۱. نصب پیش‌نیازها

موارد زیر را نصب کن:

- XAMPP با PHP نسخه 8.2 یا بالاتر و MySQL
- Composer نسخه 2

### ۲. ساخت محیط اجرایی Laravel

از مسیر اصلی پروژه، دستورات زیر را اجرا کن:

```powershell
composer create-project laravel/laravel backend-runtime "^12.0"
cd backend-runtime
composer require laravel/sanctum "^4.0"
```

### ۳. انتقال فایل‌های بک‌اند

فقط مسیرهای زیر را از پوشه `backend/` پروژه به پوشه `backend-runtime/` منتقل کن:

- `app/`
- `bootstrap/app.php`
- `routes/`
- `database/`
- `.env.example`

**مهم:** فایل‌های اصلی محیط Laravel را بازنویسی نکن. این فایل‌ها باید از نسخه اصلی Laravel باقی بمانند:

- `composer.json`
- `artisan`
- `public/index.php`
- پوشه استاندارد `config/`

### ۴. مدیریت Migrationهای پیش‌فرض

Migrationهای پیش‌فرض Laravel که جداول زیر را ایجاد می‌کنند، حذف کن:

- `users`
- `sessions`
- `cache`
- `jobs`

زیرا Migration اصلی PC FASTER این جداول را ایجاد می‌کند.

Migration مستقل Sanctum مربوط به جدول زیر را نگه دار:

- `personal_access_tokens`

### ۵. انتشار تنظیمات Sanctum

اگر تنظیمات و Migrationهای Sanctum هنوز منتشر نشده‌اند، دستور زیر را اجرا کن:

```powershell
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

### ۶. تنظیم دیتابیس MySQL

۱. فایل `.env.example` را به `.env` کپی کن.

۲. دیتابیس و دو کاربر دیتابیس معرفی‌شده در فایل `docs/LOCAL_SETUP.md` را ایجاد کن.

۳. هنگام اجرای Migrationها به‌صورت موقت از کاربر زیر استفاده کن:

`pc_faster_migrate`

۴. پس از پایان Migrationها، کاربر اتصال برنامه را در فایل `.env` به کاربر زیر برگردان:

`pc_faster_app`

### ۷. اجرای Migrationها و راه‌اندازی Laravel

دستورات زیر را به ترتیب اجرا کن:

```powershell
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

با اجرای دستور آخر، بک‌اند روی آدرس زیر در دسترس خواهد بود:

`http://127.0.0.1:8000`

### ۸. ایجاد اولین مدیر کل سیستم

برای امنیت بیشتر، رمز عبور پیش‌فرض مدیر در سورس پروژه قرار داده نشده است.

ابتدا دستور زیر را اجرا کن:

```powershell
php artisan tinker
```

سپس کد زیر را اجرا کن:

```php
$user = App\Models\User::create([
    'name' => 'مدیر کل',
    'email' => 'YOUR_ADMIN_EMAIL',
    'password' => Illuminate\Support\Facades\Hash::make('A-LONG-UNIQUE-PASSWORD'),
    'is_active' => true
]);

$user->roles()->attach(
    App\Models\Role::where('slug', 'super-admin')->value('id')
);
```

مقادیر `YOUR_ADMIN_EMAIL` و `A-LONG-UNIQUE-PASSWORD` را با ایمیل و یک رمز عبور طولانی و اختصاصی جایگزین کن.

### ۹. اجرای فرانت‌اند React

فرانت‌اند را در یک پنجره جداگانه PowerShell اجرا کن:

```powershell
cd frontend
npm install
npm run dev
```

آدرس فرانت‌اند:

`http://localhost:5173`

Vite درخواست‌های `/api` و `/sanctum` را به سرور Laravel هدایت می‌کند.

**نکته مهم:** هنگام استفاده از پروژه، نام میزبان را یکسان نگه دار. آدرس‌های `localhost` و `127.0.0.1` را به‌صورت ترکیبی در مرورگر استفاده نکن.

---

## نکات مهم درباره وضعیت فعلی پروژه

این بسته شامل سورس کد بک‌اند Laravel است، نه یک محیط اجرایی از پیش نصب‌شده.

بنابراین لازم است وابستگی‌های Composer روی سیستم مقصد نصب شوند.

در نسخه فعلی:

- ساختار API و قراردادهای ارتباط با بک‌اند آماده شده‌اند.
- ساختار اولیه دسته‌بندی‌ها و تنظیمات پنل در حالت پیش‌نمایش محلی اجرا می‌شود.
- کلاینت API و قراردادهای بک‌اند آماده شده‌اند.
- صفحات React هنوز باید به درخواست‌های احراز هویت‌شده API متصل شوند.
- ارتباط نشست کاربری و تنظیمات CSRF باید در محیط لوکال آزمایش و تأیید شوند.

**نتیجه:** تا زمانی که اتصال واقعی صفحات React به API، احراز هویت، نشست امن و عملیات دیتابیس تکمیل و آزمایش نشده‌اند، پنل را نباید یک سیستم مدیریت کاملاً عملیاتی در نظر گرفت.
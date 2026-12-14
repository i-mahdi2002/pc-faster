# طرح پایگاه داده PC FASTER

## اصول
- MySQL 8، `utf8mb4`, InnoDB و Foreign Key برای یکپارچگی داده.
- قیمت‌ها با عدد صحیح در ستون‌های `*_toman`؛ بدون Float برای مبلغ.
- دسته‌بندی سلسله‌مراتبی با `parent_id`, `position`, `show_in_menu` و `is_active`؛ منبع واحد برای مگامنو و فیلترها.
- SKU و slug یکتا؛ ایندکس روی وضعیت، دسته، برند و شناسه‌های پرتکرار.
- حذف محصول در API به‌صورت archive و حفظ داده؛ محصولات و سفارش‌های ارجاع‌شده نباید به‌سادگی حذف فیزیکی شوند.
- سفارش شامل snapshot محصول، SKU، قیمت و آدرس در لحظه ثبت است.
- موجودی با `inventories` و دفتر گردش `stock_movements`؛ تغییر موجودی بدون رویداد ثبت‌شده مجاز نیست.
- دسترسی‌ها با RBAC (`roles`, `permissions`, pivots) و کنترل سرور؛ مخفی‌کردن گزینه در React به‌تنهایی امنیت نیست.
- تنظیمات عمومی مدیر کل در `store_settings` و تنظیمات شخصی هر مدیر در `admin_preferences` نگهداری می‌شود.
- تغییرات حساس در `audit_logs` ثبت می‌شوند.

## نقشه ارتباطات

- `categories` خودارجاع است: یک دسته والد می‌تواند چند زیردسته داشته باشد.
- `products.category_id` به دسته و `products.brand_id` به برند متصل است.
- `product_images`, `product_variants` و `product_attribute_values` به محصول وابسته‌اند.
- `warehouses` و `products` از طریق `inventories` رابطه چندبه‌چند دارند؛ `stock_movements` تاریخچه تغییر را ثبت می‌کند.
- `orders` یک کاربر اختیاری و چند `order_items` دارد؛ آیتم‌ها snapshot خرید را حفظ می‌کنند.
- `payments` و `reviews` به محصول/سفارش/کاربر مرتبط می‌شوند.
- `users` از طریق `role_user` به نقش‌ها و از طریق `permission_role` نقش‌ها به مجوزها متصل می‌شوند.

## Migration اولیه

Migration موجود در `backend/database/migrations/2026_12_14_000001_create_pc_faster_core_tables.php` هسته کاربران، RBAC، کاتالوگ، موجودی، تنظیمات، audit، سفارش، پرداخت، دیدگاه و تخفیف را ایجاد می‌کند. پیش از اجرای آن در runtime تازه Laravel، Migrationهای پیش‌فرض ایجادکننده `users`, `sessions`, `cache` و `jobs` را حذف کن تا جدول تکراری ساخته نشود. Migration Sanctum برای `personal_access_tokens` مستقل است و باید باقی بماند.

## موارد مرحله بعد
- سبد خرید و خطوط سفارش با variant/warranty دقیق
- آدرس‌های مشتری، حمل‌ونقل، مرجوعی و بازپرداخت
- گالری امن فایل و پردازش تصویر
- موجودی رزروشده و تراکنش اتمیک ثبت سفارش
- تاریخچه وضعیت سفارش و outbox رویدادها
- سیاست نگهداری/پاک‌سازی لاگ و پشتیبان‌گیری

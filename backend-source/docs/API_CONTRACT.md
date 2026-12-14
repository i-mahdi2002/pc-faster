# PC FASTER API v1

Base path: `/api/v1` (JSON, UTF-8). All admin routes require a valid Laravel Sanctum session and a permission checked on the server.

## Session authentication
- `GET /sanctum/csrf-cookie`
- `POST /api/v1/auth/login` `{ email, password }`
- `GET /api/v1/auth/me`
- `POST /api/v1/auth/logout`

## Admin categories
- `GET /api/v1/admin/categories` — nested roots ordered by `position`
- `POST /api/v1/admin/categories`
- `PUT /api/v1/admin/categories/{id}`
- `DELETE /api/v1/admin/categories/{id}` — blocked while children or products remain attached

Category JSON fields: `parent_id`, `name`, `slug`, `description`, `image_path`, `icon`, `position`, `is_active`, `show_in_menu`, `meta_title`, `meta_description`.

## Products
- `GET /api/v1/admin/products?q=&per_page=` — paginated
- `POST /api/v1/admin/products`
- `PUT /api/v1/admin/products/{id}`
- `DELETE /api/v1/admin/products/{id}` — archives; does not physically delete

Price fields use integer Toman: `price_toman`, `compare_at_price_toman`.

## Admin appearance preferences
- `GET /api/v1/admin/preferences` — returns `global` and `personal`
- `PUT /api/v1/admin/preferences/personal` — current admin's preferences
- `PUT /api/v1/admin/preferences/global` — requires `settings.manage_global`

Global settings are defaults. Personal settings are overrides. The frontend should merge global defaults first, then personal preferences.

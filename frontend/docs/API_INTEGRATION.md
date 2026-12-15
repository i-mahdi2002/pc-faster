# PC FASTER — API integration map

The frontend was reviewed against the existing Laravel `routes/api.php`, API contract, controllers, models, and migration. The backend was not edited.

## Available endpoints used by the frontend

| Frontend feature | Laravel endpoint | Status |
|---|---|---|
| Sanctum CSRF cookie | `GET /sanctum/csrf-cookie` | Used before unsafe requests |
| Existing-account sign in | `POST /api/v1/auth/login` | Connected; API validates email/password |
| Current session | `GET /api/v1/auth/me` | Connected; used to restore session |
| Sign out | `POST /api/v1/auth/logout` | Connected |
| Admin category list/create/update/delete | `/api/v1/admin/categories` | Connected; server permission middleware remains authoritative |
| Admin product list/create/update/archive | `/api/v1/admin/products` | Connected; list supports `q`, `per_page`, and pagination |
| Personal admin preferences | `GET /api/v1/admin/preferences`, `PUT /api/v1/admin/preferences/personal` | Connected |

## Existing data model understood

- `User` belongs to many `Role` records; roles belong to many `Permission` records. The API login response loads roles, but does not serialize role permissions. The frontend therefore does not invent a permission matrix; Laravel's `permission:*` middleware is the final authority and returns authorization errors.
- `Category` is hierarchical through `parent_id` and `children`.
- `Product` references category and optional brand; includes slug, SKU, model, descriptions, integer Toman prices, status, and featured flag. Images and variants are separate relations.
- Inventory, orders, payments, reviews, coupons, attributes, and store settings tables exist in the migration, but no corresponding public/admin routes for the relevant customer workflows are registered in the current `routes/api.php`.

## Features intentionally not represented as real server operations

- Public product/category listing and product detail endpoints are absent. The storefront catalog still uses the repository's bundled seed/demo data and is clearly labelled as illustrative; it is not presented as live inventory.
- Customer registration, password reset, customer profile/address APIs, customer order history, notification APIs, wishlist sync, and cart sync are absent.
- Order creation, order status/fulfillment, shipping quote, coupon validation, and payment gateway APIs are absent. Checkout submission is disabled to prevent a false order confirmation.
- Admin order, inventory, customer, brand, review, discount/coupon, content, reporting, role/permission management, and store configuration endpoints are not registered. No mock dashboard numbers or fake CRUD actions are shown for these modules.

## Environment

`VITE_API_BASE_URL` defaults to `/api/v1`. For a cross-origin Laravel deployment, configure `VITE_API_BASE_URL` and `VITE_SANCTUM_CSRF_URL` to the actual API and Sanctum CSRF endpoints. Laravel's existing CORS, stateful-domain, session-cookie, and cookie-domain settings must already permit the frontend origin; this project intentionally does not alter backend configuration.

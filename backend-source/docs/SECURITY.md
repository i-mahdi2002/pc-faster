# Security baseline

- Use a dedicated MySQL account with privileges limited to this database; never connect as `root`.
- Keep `.env` out of version control and never publish `APP_KEY`, DB credentials, gateway secrets or session secrets.
- Use HTTPS and `SESSION_SECURE_COOKIE=true` outside localhost.
- Use Sanctum's stateful session authentication, HttpOnly cookies, SameSite=Lax, CSRF protection and `credentials: include` in the browser.
- Authorization is enforced by `permission:*` middleware and `User::hasPermission`; hiding a button in React is not authorization.
- Validate all writes on the server. Prices and stock quantities from the browser are never trusted.
- Use transactions for order creation, payment state transitions and inventory movements.
- Keep private uploads outside the public web root; validate MIME type, extension, size and image dimensions.
- Enable production error hiding (`APP_DEBUG=false`), rate-limit login and sensitive actions, and retain audit events for privileged changes.
- Back up MySQL and test restore procedures. Encrypt backups at rest and restrict access.
- Do not use demo catalog numbers as real business metrics.

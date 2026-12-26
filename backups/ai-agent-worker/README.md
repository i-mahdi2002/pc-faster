# PC Faster Agent — Worker backup

This folder contains a source-level backup of the **currently deployed** Cloudflare Worker.

- Snapshot date: 2026-12-26
- Worker name: `ai-agent`
- Active Cloudflare version: `8c70d466-5d5f-4508-ae5b-5ee15760b94b`
- Deployment ID: `901998ee-c692-44fa-85cd-0e125693ad9f`
- Traffic on captured version at snapshot time: 100%
- Source file: `worker.js`
- Database export: schema only; no live user records or messages are included.
- Secrets and secret values are intentionally excluded.

## Restore overview

1. Create or select the Cloudflare Worker named `ai-agent`.
2. Configure the bindings listed in `cloudflare-config.md`.
3. Recreate the D1 database schema using `database-schema.sql` only if restoring into a new/empty database. Do **not** apply it blindly to a populated production database.
4. Configure all secret bindings through Cloudflare's secret interface; this backup does not contain secret values.
5. Upload `worker.js` as the Worker module and verify the binding names before deployment.
6. Test with a staging bot/webhook before directing production Telegram traffic.

This is a code/configuration recovery snapshot, not a full live database backup. It does not contain user data, Telegram updates, API keys, bot tokens, or Cloudflare credentials.

# Cloudflare Worker configuration snapshot

- Worker: `ai-agent`
- Compatibility date: not set at snapshot time
- Compatibility flags: none
- Usage model: `standard`
- Logpush: `false`

## Bindings (names and types only)

- `AI`: `ai`
- `AI_API_KEY`: `secret_text`
- `AI_API_URL`: `plain_text`
- `AI_FALLBACK_KEY`: `plain_text`
- `AI_FALLBACK_MODEL`: `plain_text`
- `AI_FALLBACK_URL`: `plain_text`
- `AI_MODEL`: `plain_text`
- `AI_REASONING_EFFORT`: `plain_text`
- `AI_VISION`: `plain_text`
- `BOT_PASSWORD`: `secret_text`
- `DB`: `d1`
- `GITHUB_REPO`: `plain_text`
- `GITHUB_TOKEN`: `secret_text`
- `LOCKOUT_SECONDS`: `plain_text`
- `MAX_LOGIN_ATTEMPTS`: `plain_text`
- `OWNER_ID`: `plain_text`
- `SELF_WORKER_NAME`: `plain_text`
- `SESSION_TTL`: `plain_text`
- `TAVILY_API_KEY`: `secret_text`
- `TELEGRAM_TOKEN`: `secret_text`
- `TIMEZONE`: `plain_text`
- `VAULT_KEY`: `secret_text`
- `WEBHOOK_SECRET`: `secret_text`

## Required secret values

The following bindings are secret-type bindings. Their values are deliberately not exported:
- `AI_API_KEY`
- `BOT_PASSWORD`
- `GITHUB_TOKEN`
- `TAVILY_API_KEY`
- `TELEGRAM_TOKEN`
- `VAULT_KEY`
- `WEBHOOK_SECRET`

Plain-text binding values are also omitted from this public backup. Re-enter/verify them from the Cloudflare dashboard during restoration. Never paste secrets into this repository.

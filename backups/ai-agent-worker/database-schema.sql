-- Table: _cf_KV
CREATE TABLE _cf_KV (
        key TEXT PRIMARY KEY,
        value BLOB
      ) WITHOUT ROWID;

-- Table: access_invites
CREATE TABLE access_invites (id TEXT PRIMARY KEY, code_hash TEXT NOT NULL UNIQUE, status TEXT NOT NULL DEFAULT 'pending', created_by TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, used_at INTEGER, used_by TEXT, access_seconds INTEGER NOT NULL DEFAULT 604800, role TEXT NOT NULL DEFAULT 'guest');

-- Table: admin_notifications
CREATE TABLE admin_notifications (id TEXT PRIMARY KEY, recipient_id TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL, created_by TEXT NOT NULL, created_at INTEGER NOT NULL, read_at INTEGER);

-- Table: admin_permissions
CREATE TABLE admin_permissions (user_id TEXT NOT NULL, permission TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1, updated_by TEXT NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY(user_id,permission));

-- Table: ai_combo_items
CREATE TABLE ai_combo_items (combo_id TEXT NOT NULL, model_id TEXT NOT NULL, priority INTEGER NOT NULL, PRIMARY KEY(combo_id,model_id));

-- Table: ai_combos
CREATE TABLE ai_combos (id TEXT PRIMARY KEY, name TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: ai_model_capabilities
CREATE TABLE ai_model_capabilities (model_id TEXT NOT NULL, capability TEXT NOT NULL CHECK(capability IN ('stt','tts')), PRIMARY KEY(model_id,capability));

-- Table: ai_model_health
CREATE TABLE ai_model_health (model_id TEXT PRIMARY KEY, status TEXT NOT NULL DEFAULT 'unknown', latency_ms INTEGER, last_test_at INTEGER, last_error TEXT);

-- Table: ai_models
CREATE TABLE ai_models (id TEXT PRIMARY KEY, provider TEXT NOT NULL, label TEXT NOT NULL, base_url TEXT NOT NULL, model_id TEXT NOT NULL, api_key_enc TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: ai_provider_discovered_models
CREATE TABLE ai_provider_discovered_models (id TEXT PRIMARY KEY, provider_id TEXT NOT NULL, model_id TEXT NOT NULL, added_at INTEGER, discovered_at INTEGER NOT NULL, UNIQUE(provider_id,model_id));

-- Table: ai_provider_model_capabilities
CREATE TABLE ai_provider_model_capabilities (discovered_id TEXT NOT NULL, capability TEXT NOT NULL CHECK(capability IN ('stt','tts')), PRIMARY KEY(discovered_id,capability));

-- Table: ai_providers
CREATE TABLE ai_providers (id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE, base_url TEXT NOT NULL, api_key_enc TEXT NOT NULL, api_type TEXT NOT NULL DEFAULT 'openai', models_path TEXT NOT NULL DEFAULT '/models', enabled INTEGER NOT NULL DEFAULT 1, last_discovery_at INTEGER, last_error TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: ai_router_health
CREATE TABLE ai_router_health (route TEXT NOT NULL, model_ref TEXT NOT NULL, failures INTEGER NOT NULL DEFAULT 0, cooldown_until INTEGER NOT NULL DEFAULT 0, last_status INTEGER, last_error TEXT, last_latency_ms INTEGER, updated_at INTEGER NOT NULL, PRIMARY KEY(route,model_ref));

-- Table: ai_router_routes
CREATE TABLE ai_router_routes (route TEXT NOT NULL, model_ref TEXT NOT NULL, priority INTEGER NOT NULL DEFAULT 100, enabled INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY(route,model_ref));

-- Table: aiw_audio_models
CREATE TABLE aiw_audio_models (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, model_id TEXT NOT NULL, capability TEXT NOT NULL CHECK(capability IN ('stt','tts')), enabled INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, UNIQUE(user_id,model_id,capability));

-- Table: aiw_combo_steps
CREATE TABLE aiw_combo_steps (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, combo_id TEXT NOT NULL, model_id TEXT NOT NULL, position INTEGER NOT NULL, instruction TEXT, UNIQUE(combo_id,position));

-- Table: aiw_combos
CREATE TABLE aiw_combos (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, name TEXT NOT NULL, mode TEXT NOT NULL DEFAULT 'sequential', enabled INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, UNIQUE(user_id,name));

-- Table: aiw_discovered_models
CREATE TABLE aiw_discovered_models (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, provider_id TEXT NOT NULL, model_id TEXT NOT NULL, added_at INTEGER, discovered_at INTEGER NOT NULL, UNIQUE(user_id,provider_id,model_id));

-- Table: aiw_feedback
CREATE TABLE aiw_feedback (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, category TEXT NOT NULL DEFAULT 'general', message_enc TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new', created_at INTEGER NOT NULL, read_at INTEGER, read_by TEXT);

-- Table: aiw_image_models
CREATE TABLE aiw_image_models (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, provider_id TEXT NOT NULL, model_id TEXT NOT NULL, label TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, UNIQUE(user_id,provider_id,model_id));

-- Table: aiw_models
CREATE TABLE aiw_models (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, provider_id TEXT NOT NULL, model_id TEXT NOT NULL, label TEXT NOT NULL, secret_override_enc TEXT, enabled INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, UNIQUE(user_id,provider_id,model_id));

-- Table: aiw_profiles
CREATE TABLE aiw_profiles (user_id TEXT PRIMARY KEY, active_model_id TEXT, fallback_model_id TEXT, active_combo_id TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: aiw_providers
CREATE TABLE aiw_providers (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, name TEXT NOT NULL, base_url TEXT NOT NULL, api_type TEXT NOT NULL DEFAULT 'openai', secret_enc TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1, last_discovery_at INTEGER, last_error TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, UNIQUE(user_id,name));

-- Table: aiw_ui_state
CREATE TABLE aiw_ui_state (user_id TEXT PRIMARY KEY, action TEXT NOT NULL, payload TEXT NOT NULL, expires_at INTEGER NOT NULL);

-- Table: aiw_usage_events
CREATE TABLE aiw_usage_events (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, model_id TEXT NOT NULL, combo_id TEXT, duration_ms INTEGER NOT NULL, status TEXT NOT NULL, created_at INTEGER NOT NULL);

-- Table: audit
CREATE TABLE audit (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, service TEXT, method TEXT, url TEXT, status INTEGER, approved INTEGER);

-- Table: auth_attempts
CREATE TABLE auth_attempts (chat_id TEXT PRIMARY KEY, attempts INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL);

-- Table: auth_sessions
CREATE TABLE auth_sessions (chat_id TEXT PRIMARY KEY, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL);

-- Table: chat_ui_state
CREATE TABLE chat_ui_state (chat_id TEXT PRIMARY KEY, menu_message_id INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: collective_lessons
CREATE TABLE collective_lessons (id INTEGER PRIMARY KEY AUTOINCREMENT, lesson TEXT NOT NULL, category TEXT NOT NULL, fingerprint TEXT NOT NULL UNIQUE, confidence REAL NOT NULL, occurrences INTEGER NOT NULL DEFAULT 1, status TEXT NOT NULL DEFAULT 'active', created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: collective_skill_signals
CREATE TABLE collective_skill_signals (day TEXT NOT NULL, skill TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('used','good','bad')), count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(day,skill,kind));

-- Table: community_activity_daily
CREATE TABLE community_activity_daily(chat_id TEXT NOT NULL,day TEXT NOT NULL,messages INTEGER NOT NULL DEFAULT 0,unique_users INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(chat_id,day));

-- Table: community_activity_daily_users
CREATE TABLE community_activity_daily_users(chat_id TEXT NOT NULL,day TEXT NOT NULL,user_id TEXT NOT NULL,PRIMARY KEY(chat_id,day,user_id));

-- Table: community_admin_permissions
CREATE TABLE community_admin_permissions (chat_id TEXT NOT NULL, user_id TEXT NOT NULL, permission TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 0, updated_by TEXT NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY(chat_id,user_id,permission));

-- Table: community_audit
CREATE TABLE community_audit (id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT NOT NULL, actor_id TEXT, action TEXT NOT NULL, target_id TEXT, details TEXT, created_at INTEGER NOT NULL);

-- Table: community_bot_delete_queue
CREATE TABLE community_bot_delete_queue (id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT NOT NULL, message_id INTEGER NOT NULL, delete_at INTEGER NOT NULL, created_at INTEGER NOT NULL, UNIQUE(chat_id,message_id));

-- Table: community_captcha
CREATE TABLE community_captcha(chat_id TEXT NOT NULL,user_id TEXT NOT NULL,answer TEXT NOT NULL,expires_at INTEGER NOT NULL,PRIMARY KEY(chat_id,user_id));

-- Table: community_chats
CREATE TABLE community_chats (chat_id TEXT PRIMARY KEY, type TEXT NOT NULL, title TEXT, username TEXT, status TEXT NOT NULL DEFAULT 'active', added_by TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: community_digest_runs
CREATE TABLE community_digest_runs(chat_id TEXT NOT NULL,day TEXT NOT NULL,sent_at INTEGER NOT NULL,PRIMARY KEY(chat_id,day));

-- Table: community_faq
CREATE TABLE community_faq(id TEXT PRIMARY KEY,chat_id TEXT NOT NULL,question TEXT NOT NULL,answer TEXT NOT NULL,enabled INTEGER NOT NULL DEFAULT 1,created_at INTEGER NOT NULL);

-- Table: community_force_adds
CREATE TABLE community_force_adds (chat_id TEXT NOT NULL, epoch TEXT NOT NULL, invited_id TEXT NOT NULL, inviter_id TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY(chat_id,epoch,invited_id));

-- Table: community_join_requests
CREATE TABLE community_join_requests (id TEXT PRIMARY KEY, chat_id TEXT NOT NULL, user_id TEXT NOT NULL, invite_link TEXT, created_at INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'pending');

-- Table: community_member_flags
CREATE TABLE community_member_flags (chat_id TEXT NOT NULL, user_id TEXT NOT NULL, flag TEXT NOT NULL, set_by TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY(chat_id,user_id,flag));

-- Table: community_member_stats
CREATE TABLE community_member_stats(chat_id TEXT NOT NULL,user_id TEXT NOT NULL,username TEXT,display_name TEXT,messages INTEGER NOT NULL DEFAULT 0,xp INTEGER NOT NULL DEFAULT 0,last_seen INTEGER NOT NULL,PRIMARY KEY(chat_id,user_id));

-- Table: community_message_log
CREATE TABLE community_message_log (chat_id TEXT NOT NULL, message_id INTEGER NOT NULL, user_id TEXT, username TEXT, display_name TEXT, created_at INTEGER NOT NULL, PRIMARY KEY(chat_id,message_id));

-- Table: community_message_rate
CREATE TABLE community_message_rate (chat_id TEXT NOT NULL, user_id TEXT NOT NULL, created_at INTEGER NOT NULL);

-- Table: community_moderation
CREATE TABLE community_moderation(chat_id TEXT NOT NULL,user_id TEXT NOT NULL,last_text_hash TEXT,last_text_at INTEGER NOT NULL DEFAULT 0,repeats INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(chat_id,user_id));

-- Table: community_panel_state
CREATE TABLE community_panel_state (chat_id TEXT PRIMARY KEY, message_id INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: community_pending_actions
CREATE TABLE community_pending_actions (id TEXT PRIMARY KEY, chat_id TEXT NOT NULL, actor_id TEXT NOT NULL, payload TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL);

-- Table: community_repost_sessions
CREATE TABLE community_repost_sessions (owner_id TEXT PRIMARY KEY, stage TEXT NOT NULL, source_chat_id TEXT, source_message_id INTEGER, source_text TEXT, media_type TEXT, target_chat_id TEXT, mode TEXT NOT NULL DEFAULT 'copy', edited_caption TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: community_schedule_preset_meta
CREATE TABLE community_schedule_preset_meta (chat_id TEXT PRIMARY KEY,seeded_at INTEGER NOT NULL);

-- Table: community_schedule_presets
CREATE TABLE community_schedule_presets (chat_id TEXT NOT NULL,id TEXT NOT NULL,label TEXT NOT NULL,kind TEXT NOT NULL,time_local TEXT NOT NULL,weekday INTEGER,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,PRIMARY KEY(chat_id,id));

-- Table: community_settings
CREATE TABLE community_settings (chat_id TEXT PRIMARY KEY, config TEXT NOT NULL, updated_by TEXT, updated_at INTEGER NOT NULL);

-- Table: community_strikes
CREATE TABLE community_strikes (chat_id TEXT NOT NULL, user_id TEXT NOT NULL, strikes INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL, PRIMARY KEY(chat_id,user_id));

-- Table: community_tasks
CREATE TABLE community_tasks (id TEXT PRIMARY KEY, chat_id TEXT NOT NULL, creator_id TEXT NOT NULL, content TEXT NOT NULL, due_at INTEGER NOT NULL, timezone TEXT NOT NULL, recurrence TEXT NOT NULL DEFAULT 'once', status TEXT NOT NULL DEFAULT 'active', last_run_at INTEGER, created_at INTEGER NOT NULL, media_type TEXT, file_id TEXT);

-- Table: community_ui_state
CREATE TABLE community_ui_state(actor_id TEXT PRIMARY KEY,chat_id TEXT NOT NULL,action TEXT NOT NULL,recurrence TEXT,created_at INTEGER NOT NULL);

-- Table: credentials
CREATE TABLE credentials (name TEXT PRIMARY KEY, base_url TEXT, header TEXT, prefix TEXT, secret_enc TEXT, created_at INTEGER);

-- Table: image_daily_usage
CREATE TABLE image_daily_usage (user_id TEXT NOT NULL, day TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL, PRIMARY KEY(user_id,day));

-- Table: invite_attempts
CREATE TABLE invite_attempts (telegram_id TEXT PRIMARY KEY, attempts INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL);

-- Table: member_audit
CREATE TABLE member_audit (id INTEGER PRIMARY KEY AUTOINCREMENT, actor_id TEXT NOT NULL, target_id TEXT, event TEXT NOT NULL, details TEXT, created_at INTEGER NOT NULL);

-- Table: member_credits
CREATE TABLE member_credits (user_id TEXT PRIMARY KEY, balance INTEGER NOT NULL DEFAULT 0, updated_by TEXT NOT NULL, updated_at INTEGER NOT NULL);

-- Table: member_feedback_ratings
CREATE TABLE member_feedback_ratings (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5), created_at INTEGER NOT NULL);

-- Table: member_notes
CREATE TABLE member_notes (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, author_id TEXT NOT NULL, note TEXT NOT NULL, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: member_subscriptions
CREATE TABLE member_subscriptions (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, plan_id TEXT NOT NULL, starts_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'active', created_by TEXT NOT NULL, created_at INTEGER NOT NULL);

-- Table: member_tags
CREATE TABLE member_tags (user_id TEXT NOT NULL, tag TEXT NOT NULL, created_by TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY(user_id,tag));

-- Table: member_usage_events
CREATE TABLE member_usage_events (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('ai','web')), created_at INTEGER NOT NULL);

-- Table: members
CREATE TABLE members (telegram_id TEXT PRIMARY KEY, role TEXT NOT NULL DEFAULT 'guest', status TEXT NOT NULL DEFAULT 'active', access_started_at INTEGER NOT NULL, access_expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: memories
CREATE TABLE "memories" (id INTEGER PRIMARY KEY AUTOINCREMENT, content TEXT NOT NULL, scope TEXT NOT NULL DEFAULT 'shared', chat_id TEXT, created_at INTEGER);

-- Table: messages
CREATE TABLE messages (id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, role TEXT, content TEXT, created_at INTEGER);

-- Table: pending
CREATE TABLE pending (id TEXT PRIMARY KEY, chat_id TEXT, kind TEXT, payload TEXT, created_at INTEGER);

-- Table: processed_updates
CREATE TABLE processed_updates (update_id INTEGER PRIMARY KEY, processed_at INTEGER NOT NULL);

-- Table: schema_migrations
CREATE TABLE schema_migrations (version INTEGER PRIMARY KEY, name TEXT NOT NULL, applied_at INTEGER NOT NULL);

-- Table: settings
CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT);

-- Table: skills
CREATE TABLE skills (name TEXT PRIMARY KEY, instructions TEXT, updated_at INTEGER);

-- Table: subscription_plans
CREATE TABLE subscription_plans (id TEXT PRIMARY KEY, name TEXT NOT NULL, duration_days INTEGER NOT NULL, credits INTEGER NOT NULL DEFAULT 0, image_limit INTEGER NOT NULL DEFAULT 5, enabled INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);

-- Table: user_credentials
CREATE TABLE user_credentials (user_id TEXT NOT NULL, name TEXT NOT NULL, base_url TEXT NOT NULL, header TEXT NOT NULL, prefix TEXT NOT NULL, secret_enc TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY(user_id,name));

-- Table: user_profiles
CREATE TABLE user_profiles (user_id TEXT PRIMARY KEY, first_name TEXT, last_name TEXT, username TEXT, language_code TEXT, phone_enc TEXT, phone_consent_at INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, birth_date TEXT, birth_date_consent_at INTEGER);

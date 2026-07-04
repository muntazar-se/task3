# Learned Lessons

## 2026 — next-intl middleware double-wrap bug
**Problem:** `createIntlMiddleware is not a function` runtime error
**Root Cause:** next-intl v3.26.x exports the middleware as `module.default.default` not `module.default`. Direct named import fails silently.
**Fix / Prevention:** Always import as `import middlewareModule from 'next-intl/middleware'` then `const createMiddleware = middlewareModule.default ?? middlewareModule`
**Relevant Files:** middleware.js

## 2026 — service_role permission denied on all tables
**Problem:** `permission denied for table products` error during build-time data fetching
**Root Cause:** Tables created via SQL Editor do not automatically grant query privileges to service_role. Only Table Editor UI does this automatically.
**Fix / Prevention:** Always add these two lines at the END of schema.sql:
  GRANT USAGE ON SCHEMA public TO service_role;
  GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO service_role;
**Relevant Files:** lib/schema.sql

## 2026 — First-user admin trigger fails silently
**Problem:** First user signs up but does not appear in admins table. Admin login fails.
**Root Cause:** Trigger function without explicit `language plpgsql` on its own line and without `public.` schema prefix fails in Supabase's permission model.
**Fix / Prevention:** Always write the function as:
  create or replace function public.handle_first_user_admin()
  returns trigger
  language plpgsql
  security definer as $$ ... $$;
**Relevant Files:** lib/schema.sql

## 2026 — Supabase over-requesting in middleware
**Problem:** auth.getUser() called on every request caused dozens of /user requests per second
**Root Cause:** Middleware running Supabase auth check on ALL routes instead of only /admin routes
**Fix / Prevention:** Only run Supabase auth check when pathname.includes('/admin'). All other routes return intlMiddleware response immediately without any Supabase call.
**Relevant Files:** middleware.js

## 2026 — Hydration mismatch from browser extensions
**Problem:** React hydration error on body tag from Grammarly injecting attributes
**Fix / Prevention:** Always add suppressHydrationWarning to <body> tag, not <html>
**Relevant Files:** app/[locale]/layout.jsx

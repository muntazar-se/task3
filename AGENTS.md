# AGENTS.md
# Permanent Project Rules

## FIRST ACTIONS EVERY SESSION
1. Read References/learned_lessons.md
2. Add entries any time you encounter a bug or make a significant architectural decision

## ABSOLUTE RULES
- NO TypeScript — .js and .jsx only
- App Router only — never use pages/ directory
- No Supabase queries at runtime on storefront — build time only
- RTL-first — use ps-*, pe-*, ms-*, me-* never pl-*, pr-*
- No hardcoded strings — all text through useTranslations()
- No hardcoded colors — all via CSS custom properties
- suppressHydrationWarning on body tag only
- next-intl middleware: import as module then access .default ?? module

## MIDDLEWARE CRITICAL NOTE
Never call supabase.auth.getUser() on every request.
Only run auth check when pathname.includes('/admin').

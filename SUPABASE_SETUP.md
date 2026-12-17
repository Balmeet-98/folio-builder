# Supabase Auth & 6-Digit OTP Setup

FolioPage uses `@supabase/ssr` and `@supabase/supabase-js` with 6-digit email OTP verification across **Sign up**, **One-time Email Sign in**, and **Password Recovery**.

## 1. Environment Variables

Copy `.env.example` to `.env.local`. Use the publishable key from **Supabase Dashboard → Settings → API Keys → Publishable and secret API keys** (or the project **Connect** dialog).

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

The legacy `anon` key still works if you set `NEXT_PUBLIC_SUPABASE_ANON_KEY` instead. The publishable key is preferred when both are present. Supabase is deprecating `anon` and `service_role` keys in early 2027.

Do not put a secret key (`sb_secret_...`) in any `NEXT_PUBLIC_` variable. This app does not use a secret key: browser, middleware, and server auth all run with the publishable key and the signed-in user's session.

## 2. Configure 6-Digit OTP Email Templates in Supabase

In **Supabase Dashboard -> Authentication -> Email Templates**, include `{{ .Token }}` in these three templates so Supabase emails the 6-digit numeric OTP code directly to users:

1. **Confirm signup**:
   - Display `{{ .Token }}` as the 6-digit verification code.
2. **Magic Link** (used by `signInWithOtp` passwordless login):
   - Display `{{ .Token }}` as the 6-digit sign-in code.
3. **Reset Password** (used by `resetPasswordForEmail` -> `/verify-otp?type=recovery` -> `/reset-password`):
   - Display `{{ .Token }}` as the 6-digit recovery code.
   - *(Optional fallback)*: `/auth/callback` also supports `{{ .ConfirmationURL }}` / `token_hash` links automatically.

## 3. Redirect URLs

In **Supabase Dashboard -> Authentication -> URL Configuration**:
- **Site URL**: `http://localhost:3000` (or your production domain)
- **Redirect URLs**: Add `http://localhost:3000/auth/callback` (and `https://yourdomain.com/auth/callback` in production).

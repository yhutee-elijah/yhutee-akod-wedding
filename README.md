
# Yhutee & Akod — Wedding Website (Ready to Deploy)

This is a ready-to-deploy Next.js starter site (Tailwind + Supabase) built for **Yhutee & Akod**.
Theme: **Cream & Gold**
Traditional: **11/11/2025** at Abiakpo Ikot Essien, Ikot Ekpene, Akwa Ibom State
Church: **15/11/2025** at Calamus Encounter Church, TRC hall, Calabar

---

## What this includes
- Homepage with wedding dates & locations
- "Our Story", "About the Couple", "Gallery", "Gifts" (placeholders)
- Photo upload UI (uploads to Supabase Storage `photos` bucket)
- Functional guestbook using Supabase `messages` table (messages appear after submission / reload)
- Tailwind CSS and simple cream/gold styling
- `.env.local.template` for environment variable placeholders

---

## Before you deploy (Supabase setup)

1. Go to https://app.supabase.com and sign up / log in with your email: **utibeelijah11@gmail.com** (you will set your own password).
2. Create a new project. Choose a name you like and a free database password.
3. In the Supabase project:
   - Go to **Table Editor** and create a table named `messages` with columns:
     - `id` uuid PRIMARY KEY default `gen_random_uuid()` (or use `uuid_generate_v4()`)
     - `name` text
     - `message` text
     - `created_at` timestamptz default `now()`
   - (Optional) Enable Row Level Security and create a policy to allow anonymous inserts:
     ```sql
     alter table messages enable row level security;

     create policy "anon_insert_messages" on messages
       for insert
       with check (auth.role() = 'anon');
     ```
   - Go to **Storage** → create a bucket called `photos`. (You can make it public for easy image serving.)
4. Get your **Project URL** and **anon (public) API key** from Project Settings → API.
5. Copy `.env.local.template` to `.env.local` in the project root and fill:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

---

## Local development

```bash
# Install deps
npm install

# Run dev server
npm run dev
# Open http://localhost:3000
```

---

## Deploy to Vercel (one-click friendly)

Option A — Vercel Dashboard (recommended for beginners)
1. Zip the project and upload to a GitHub repo, or import this repo to Vercel.
2. In Vercel Dashboard, create a new project and connect your repo.
3. In the Vercel Project Settings, add the Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy — Vercel will build and publish your site.

Option B — Vercel CLI
```bash
npm i -g vercel
vercel login
vercel
# add env vars in Dashboard or via `vercel env add`
```

---

## Notes & security
- DO NOT publish sensitive bank credentials in plain text on a public site. If you plan to add account details for gifts, consider showing them in a secure/admin area or linking to a payment provider.
- The anon key is safe for client-side use when RLS policies are configured correctly for the guestbook.
- If you want photo uploads to be private, use signed URLs or server-side/upload functions.

---

If you want, I can next:
- Fill the About / Story sections for you,
- Add the 6 photos when they're ready,
- Add a small admin page to edit content and moderate messages,
- Walk you through the exact Vercel deploy (I can paste the clicks and fields).


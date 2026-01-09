# Supabase Integration - Setup Guide

## ✅ What Changed

Your frontend now connects **directly to Supabase** instead of fetching from Admin Portal API.

### New Files:
- `lib/supabase.ts` - Supabase client & queries
- `.env.local.example` - Environment variables template

### Modified Files:
- `lib/api.ts` - Now uses Supabase queries instead of fetch API

---

## 🔧 Setup Instructions

### Step 1: Get Supabase Credentials

1. Go to: https://supabase.com/dashboard
2. Select your project (same one used by travel-cms-admin)
3. Go to: **Settings** → **API**
4. Copy:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (starts with `eyJhbGc...`)

### Step 2: Create `.env.local` File

```bash
# In /incentivevietnam.in.th/ directory
cp .env.local.example .env.local
```

Then edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 3: Restart Dev Server

```bash
# Stop current server (Ctrl+C)
npm run dev
```

---

## 🎯 How It Works

### Before (Old):
```
Frontend → Admin Portal API → Supabase
  (3002)      (3000)            (DB)
```

### After (New):
```
Frontend → Supabase
  (3002)      (DB)
```

**Benefits:**
- ✅ Faster (no middleman)
- ✅ Real-time data
- ✅ Reduced server load
- ✅ ISR works better

---

## 📊 What Gets Fetched

### Programs:
- Filters by: `site_id` (from slug: `incentivevietnam-in-th`)
- Shows only: `is_published = true`
- Ordered by: `is_featured DESC`, `created_at DESC`

### Posts:
- Filters by: `site_id`
- Shows only: `is_published = true`
- Ordered by: `created_at DESC`

### Leads (Inquiry Form):
- Inserts to: `leads` table
- Auto-sets: `status = 'new'`, `source = 'website_inquiry'`
- Links to: `site_id` and optional `program_id`

---

## 🧪 Testing

### 1. Test Programs Page
```bash
# Open: http://localhost:3002/programs
# Should show all published programs for incentivevietnam-in-th
```

### 2. Test Blog Page
```bash
# Open: http://localhost:3002/blog
# Should show all published posts for incentivevietnam-in-th
```

### 3. Test Homepage
```bash
# Open: http://localhost:3002
# Should show featured programs & posts
```

### 4. Test Inquiry Form
```bash
# Open: http://localhost:3002/contact
# Submit form
# Check in Admin: http://localhost:3000/leads
# Should see new lead
```

---

## ⚠️ Important Notes

### Site Identification
The frontend identifies itself using **slug** from `data/site.ts`:
```ts
slug: "incentivevietnam-in-th"
```

This **MUST MATCH** the slug in your Supabase `sites` table!

### Data Requirements
Make sure you have data in Admin CMS:
1. Site must exist with slug `incentivevietnam-in-th`
2. Site must have `is_active = true`
3. Programs/Posts must have `is_published = true`

### ISR (Incremental Static Regeneration)
Pages revalidate every 60 seconds (set in `revalidate: 60`).

---

## 🐛 Troubleshooting

### Error: "Supabase not configured"
→ Check `.env.local` exists and has correct values
→ Restart dev server after creating `.env.local`

### No programs/posts showing
→ Check site exists in Supabase with slug `incentivevietnam-in-th`
→ Check `is_published = true` for items
→ Check `is_active = true` for site

### Console errors
→ Open browser console (F12)
→ Check for Supabase connection errors
→ Verify API keys are correct

---

## 📁 File Structure

```
lib/
├── api.ts          # Public API (unchanged interface)
├── supabase.ts     # NEW - Supabase queries
├── types.ts        # TypeScript types
└── utils.ts        # Utilities

data/
└── site.ts         # Site config (slug must match DB!)

.env.local          # YOUR FILE (not in git)
.env.local.example  # Template
```

---

## 🚀 Next Steps

1. ✅ Setup `.env.local` with Supabase credentials
2. ✅ Restart dev server
3. ✅ Test all pages work
4. 🎉 Deploy to production with same env vars

---

*Updated: 2025-12-29 - Direct Supabase Integration*


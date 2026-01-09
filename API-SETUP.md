# Frontend API Configuration - Complete!

## ✅ Configuration Updated

### 1. Site Config (`data/site.ts`)

```typescript
slug: "incentivevietnam-in-th"
apiUrl: "http://localhost:3000/api/export/incentivevietnam-in-th"
leadsApiUrl: "http://localhost:3000/api/leads"
```

**Important:** The `slug` must match exactly with the site slug in Admin Portal!

### 2. API Functions (`lib/api.ts`)

Updated to use new config structure:
- `getPrograms()` → Fetches from `${siteConfig.apiUrl}/programs`
- `getPosts()` → Fetches from `${siteConfig.apiUrl}/posts`
- `submitInquiry()` → Posts to `siteConfig.leadsApiUrl`

### 3. Pages Updated

All pages already use API functions:
- `/programs` - Uses `getPrograms()`
- `/programs/[slug]` - Uses `getProgramBySlug()`
- `/blog` - Uses `getPosts()`
- `/blog/[slug]` - Uses `getPostBySlug()`
- `/interests/[slug]` - Uses `getProgramsByInterest()`
- `/destinations/[slug]` - Uses `getProgramsByDestination()`

### 4. Build Status

✅ **Build Passed!** - 30 pages generated
✅ All TypeScript errors fixed
✅ ISR enabled (60s revalidation)

---

## 🚀 Next Steps

### Step 1: Create Site in Admin Portal

Go to: http://localhost:3000/sites/new

**IMPORTANT:** Site slug must be exactly: `incentivevietnam-in-th`

```
Name: Incentive Vietnam In TH
Slug: incentivevietnam-in-th  ⚠️ MUST MATCH!
Domain: incentivevietnam.in.th
Primary Color: #dc2626
Status: ✅ Active
```

### Step 2: Add Content

1. **Programs:** http://localhost:3000/sites/incentivevietnam-in-th/programs/new
2. **Posts:** http://localhost:3000/sites/incentivevietnam-in-th/posts/new

**Remember:** Set "Published" = ✅ to show on frontend

### Step 3: Test API Endpoints

```bash
# Test Programs API
curl http://localhost:3000/api/export/incentivevietnam-in-th/programs

# Test Posts API
curl http://localhost:3000/api/export/incentivevietnam-in-th/posts
```

### Step 4: Start Frontend

```bash
cd /Users/mac12345612ak/Desktop/Projects/incentivevietnam.in.th
npm run dev
```

Frontend runs on: **http://localhost:3002**

---

## 🔗 Data Flow

```
Admin Portal (localhost:3000)
   ↓
   Create/Edit Programs & Posts
   ↓
   API: /api/export/incentivevietnam-in-th/programs
   API: /api/export/incentivevietnam-in-th/posts
   ↓
Frontend (localhost:3002)
   ↓
   ISR: Revalidates every 60 seconds
   ↓
   Pages display latest data
```

---

## 📋 Checklist

- [x] Update `data/site.ts` config
- [x] Update `lib/api.ts` functions
- [x] Verify pages use API
- [x] Fix TypeScript errors
- [x] Build successfully
- [ ] Create site in Admin Portal (slug: incentivevietnam-in-th)
- [ ] Add programs and posts
- [ ] Test API endpoints
- [ ] Start frontend server
- [ ] Verify data appears on frontend

---

## ⚠️ Common Issues

### Issue 1: No Data Shows on Frontend
**Cause:** Site slug mismatch  
**Fix:** Ensure Admin Portal site slug = `incentivevietnam-in-th` (exact match!)

### Issue 2: Programs/Posts Not Visible
**Cause:** Not published  
**Fix:** Check "Published" toggle in Admin Portal

### Issue 3: 404 on API
**Cause:** Admin Portal not running  
**Fix:** Start Admin Portal on port 3000

---

## 🎯 Quick Start

```bash
# Terminal 1: Admin Portal
cd /Users/mac12345612ak/Desktop/Projects/travel-cms-admin
npm run dev  # Port 3000

# Terminal 2: Frontend
cd /Users/mac12345612ak/Desktop/Projects/incentivevietnam.in.th
npm run dev  # Port 3002

# Then:
# 1. Create site "incentivevietnam-in-th" in Admin
# 2. Add programs and posts
# 3. Visit http://localhost:3002
```

---

**Last Updated:** 2025-12-28  
**Status:** ✅ Ready for Testing


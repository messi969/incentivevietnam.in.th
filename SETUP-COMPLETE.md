# ✅ เชื่อม Supabase เรียบร้อยแล้ว!

## 🎯 สิ่งที่ทำ

แก้ Frontend **incentivevietnam.in.th** ให้ดึงข้อมูลตรงจาก **Supabase** แทน Admin Portal API

### ไฟล์ที่สร้างใหม่:
- ✅ `lib/supabase.ts` - Supabase client และ queries
- ✅ `.env.local.example` - Template สำหรับ environment variables
- ✅ `SUPABASE-INTEGRATION.md` - คู่มือการตั้งค่า

### ไฟล์ที่แก้ไข:
- ✅ `lib/api.ts` - เปลี่ยนจาก fetch API → Supabase queries
- ✅ `package.json` - เพิ่ม `@supabase/supabase-js`

### Build Status:
- ✅ `npm run build` สำเร็จ (0 errors)
- ✅ 13 routes compiled
- ✅ TypeScript ผ่านทั้งหมด

---

## 👉 สิ่งที่คุณต้องทำ (3 ขั้นตอน)

### 1️⃣ สร้างไฟล์ `.env.local`

```bash
cd /Users/mac12345612ak/Desktop/Projects/incentivevietnam.in.th
cp .env.local.example .env.local
```

### 2️⃣ ใส่ Supabase Credentials

แก้ไขไฟล์ `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**ดูค่าได้ที่:**
- https://supabase.com/dashboard → เลือก project
- Settings → API
- คัดลอก **Project URL** และ **anon public key**

### 3️⃣ Restart Dev Server

```bash
# หยุด server ที่กำลังรัน (Ctrl+C)
npm run dev
```

---

## 🎁 สิ่งที่คุณได้

### ระบบใหม่ (ตรงจาก Supabase):
```
Frontend (3002) ──▶ Supabase
```

### ข้อดี:
- ⚡ **เร็วขึ้น** - ไม่ผ่าน middleman
- 🔄 **Real-time** - ข้อมูลล่าสุดตลอด
- 🎯 **ประหยัด** - ลด load ของ Admin server
- 📊 **ISR ดีขึ้น** - Cache management ดีกว่า

### หน้าที่ดึงจาก Supabase:
| หน้า | URL | ข้อมูล |
|------|-----|--------|
| Programs | `/programs` | Programs ทั้งหมด (published) |
| Program Detail | `/programs/[slug]` | Program แต่ละรายการ |
| Blog | `/blog` | Posts ทั้งหมด (published) |
| Blog Detail | `/blog/[slug]` | Post แต่ละรายการ |
| Homepage | `/` | Featured programs & posts |
| Interests | `/interests/[slug]` | Programs filtered by interest |
| Destinations | `/destinations/[slug]` | Programs filtered by destination |
| Contact Form | `/contact` | Submit → creates Lead in Supabase |

---

## 🧪 การทดสอบ

### ก่อนทดสอบ - ตรวจสอบ:
1. ✅ Site `incentivevietnam-in-th` มีใน Supabase (table: `sites`)
2. ✅ Site มี `is_active = true`
3. ✅ มี Programs/Posts ที่ `is_published = true`

### ทดสอบหน้า Programs:
```bash
# 1. เปิด: http://localhost:3002/programs
# 2. ควรเห็น programs จาก Supabase
# 3. คลิกดูรายละเอียด
```

### ทดสอบหน้า Blog:
```bash
# 1. เปิด: http://localhost:3002/blog
# 2. ควรเห็น posts จาก Supabase
# 3. คลิกอ่านบทความ
```

### ทดสอบ Contact Form:
```bash
# 1. เปิด: http://localhost:3002/contact
# 2. กรอกฟอร์ม Submit
# 3. เช็คใน Admin: http://localhost:3000/leads
# 4. ควรเห็น lead ใหม่
```

---

## ⚠️ สิ่งสำคัญ

### Slug ต้องตรงกัน!
ใน `data/site.ts`:
```ts
slug: "incentivevietnam-in-th"
```

ใน Supabase `sites` table:
```sql
SELECT * FROM sites WHERE slug = 'incentivevietnam-in-th';
```

**ต้องตรงกัน!** ไม่งั้นจะหาข้อมูลไม่เจอ

### ISR Revalidation:
- Pages จะ revalidate ทุก **60 วินาที**
- แก้ใน `data/site.ts` → `revalidate: 60`
- หมายความว่า: ข้อมูลใหม่จะแสดงภายใน 1 นาที

---

## 📊 Data Flow

### getPrograms():
```
1. Query Supabase: sites WHERE slug = 'incentivevietnam-in-th'
2. Get site.id
3. Query Supabase: programs WHERE site_id = [id] AND is_published = true
4. ORDER BY is_featured DESC, created_at DESC
5. Return []
```

### getPosts():
```
1. Query Supabase: sites WHERE slug = 'incentivevietnam-in-th'
2. Get site.id
3. Query Supabase: posts WHERE site_id = [id] AND is_published = true
4. ORDER BY created_at DESC
5. Return []
```

### submitInquiry():
```
1. Query Supabase: sites WHERE slug = 'incentivevietnam-in-th'
2. Get site.id
3. INSERT INTO leads (site_id, contact_name, email, phone, ...)
4. Status = 'new', Source = 'website_inquiry'
```

---

## 🐛 แก้ปัญหา

### ❌ Error: "Supabase not configured"
**สาเหตุ:** ไม่มีไฟล์ `.env.local` หรือค่าไม่ถูก  
**แก้:** สร้าง `.env.local` และใส่ค่า Supabase URL + Key

### ❌ ไม่เห็น programs/posts
**สาเหตุ:** 
- Site ไม่มีใน DB
- Site มี `is_active = false`
- Programs/Posts มี `is_published = false`

**แก้:** ไปที่ Admin CMS (localhost:3000) ตรวจสอบ

### ❌ Console error
**แก้:** เปิด Browser Console (F12) → ดู error message → ตรวจสอบ:
- Supabase URL ถูกต้องไหม
- Anon Key ถูกต้องไหม
- Restart dev server หลังแก้ `.env.local`

---

## 📚 เอกสารเพิ่มเติม

- `SUPABASE-INTEGRATION.md` - คู่มือโดยละเอียด
- `.env.local.example` - ตัวอย่าง env file
- `lib/supabase.ts` - อ่านโค้ดและ comments

---

## 🚀 Production Deployment

เมื่อ deploy production (Vercel/Netlify):

1. เพิ่ม Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL = https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGc...
   ```

2. Deploy as usual:
   ```bash
   npm run build
   npm run start
   ```

3. ✅ เว็บจะดึงข้อมูลจาก Supabase แบบ real-time!

---

*Last updated: 2025-12-29 - Direct Supabase Integration*


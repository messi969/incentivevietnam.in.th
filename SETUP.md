# Environment Configuration

## Step 1: Create .env.local file

Create a file named `.env.local` in the root directory with:

```bash
NEXT_PUBLIC_ADMIN_API_URL=http://localhost:3000
NEXT_PUBLIC_SITE_SLUG=incentive-vietnam
```

## Step 2: Create Site in Admin Portal

1. Go to http://localhost:3000/sites/new
2. Create a new site with these details:
   - **Name:** Incentive Vietnam
   - **Slug:** `incentive-vietnam` (IMPORTANT: must match NEXT_PUBLIC_SITE_SLUG)
   - **Domain:** incentivevietnam.in.th
   - **Primary Color:** #14b8a6
   - **Status:** Active

## Step 3: Add Programs and Posts

1. Create programs at http://localhost:3000/sites/incentive-vietnam/programs/new
2. Create posts at http://localhost:3000/sites/incentive-vietnam/posts/new

## Step 4: Start Frontend Server

```bash
cd /Users/mac12345612ak/Desktop/Projects/incentivevietnam.in.th
npm run dev
```

Frontend will run on: http://localhost:3002

## API Endpoints

- **Programs:** http://localhost:3000/api/export/incentive-vietnam/programs
- **Posts:** http://localhost:3000/api/export/incentive-vietnam/posts

## Testing

1. Admin Portal: http://localhost:3000
2. Frontend Site: http://localhost:3002
3. Check if programs and posts from admin appear on frontend

## Important Notes

- The `siteSlug` in `.env.local` MUST match the site slug in the admin portal
- Data is currently stored in localStorage (persists across browser sessions)
- For production, connect to Supabase database


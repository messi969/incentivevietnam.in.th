# Color Replacement Patterns

## Comprehensive list of replacements made:

### Background Colors
- `bg-primary-600` → `bg-primary`
- `bg-primary-700` → `bg-primary` (with hover:opacity-90)
- `bg-primary-800` → `bg-secondary`
- `bg-primary-500` → `bg-primary`
- `bg-primary-50` → `bg-primary/10`
- `bg-primary-100` → `bg-primary/20`
- `bg-amber-500` → `bg-accent`
- `hover:bg-primary-700` → `hover:opacity-90`
- `hover:bg-primary-50` → `hover:bg-primary/10`

### Text Colors
- `text-primary-600` → `text-primary`
- `text-primary-700` → `text-primary`
- `text-primary-500` → `text-primary`
- `text-primary-400` → `text-accent`
- `text-primary-50` → `opacity-90` (on white text)
- `text-primary-100` → `opacity-80` (on white text)
- `hover:text-primary-600` → `hover:text-primary`
- `hover:text-primary-700` → `hover:text-primary`
- `hover:text-primary-100` → `hover:opacity-80`

### Border Colors
- `border-primary-600` → `border-primary`
- `border-primary-500` → `border-primary`

### Gradients
- `from-primary-600 to-primary-700` → `from-primary to-secondary`
- `from-primary-600 to-primary-800` → `from-primary via-primary to-secondary`

### Special Cases
- Check marks: `text-primary-500` → `text-success` (for checkmarks/success indicators)
- Icons in footer: `text-primary-400` → `text-accent`
- Featured badges: `bg-amber-500` → `bg-accent`

## Files Updated So Far:
- ✅ components/layout/Header.tsx
- ✅ components/layout/Footer.tsx  
- ✅ app/page.tsx (Homepage)
- ✅ app/programs/page.tsx

## Files Remaining:
- ⏳ app/programs/[slug]/page.tsx
- ⏳ app/about/page.tsx
- ⏳ app/contact/page.tsx
- ⏳ app/blog/page.tsx
- ⏳ app/blog/[slug]/page.tsx
- ⏳ app/destinations/[slug]/page.tsx
- ⏳ app/interests/[slug]/page.tsx
- ⏳ components/InquiryForm.tsx











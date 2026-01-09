# Dynamic Color System Guide

## Overview

The site now uses a **dynamic 7-color system** that pulls colors from the Supabase database. Colors are configured in the Admin Portal (`/sites/[slug]` settings) and automatically applied to the frontend.

---

## 🎨 Color Palette

| Color Name | CSS Variable | Tailwind Class | Use Case |
|------------|--------------|----------------|----------|
| **Primary** | `var(--color-primary)` | `bg-primary`, `text-primary`, `border-primary` | Main brand color, headers, primary buttons |
| **Secondary** | `var(--color-secondary)` | `bg-secondary`, `text-secondary` | Supporting elements, secondary buttons |
| **Accent** | `var(--color-accent)` | `bg-accent`, `text-accent` | Call-to-action, highlights |
| **Neutral** | `var(--color-neutral)` | `bg-neutral`, `text-neutral` | Text, borders, backgrounds |
| **Success** | `var(--color-success)` | `bg-success`, `text-success` | Success messages, confirmations |
| **Warning** | `var(--color-warning)` | `bg-warning`, `text-warning` | Warning messages |
| **Error** | `var(--color-error)` | `bg-error`, `text-error` | Error messages, validation |

---

## 🛠️ How It Works

### 1. Database Storage
Colors are stored in the `sites` table in Supabase:
```sql
SELECT primary_color, secondary_color, accent_color, neutral_color,
       success_color, warning_color, error_color
FROM sites
WHERE slug = 'incentivevietnam-in-th';
```

### 2. Server-Side Fetch
`app/layout.tsx` fetches colors on the server:
```typescript
const colors = await getSiteColors()
```

### 3. CSS Variable Injection
`ColorStyleInjector` component injects colors as CSS variables:
```typescript
document.documentElement.style.setProperty('--color-primary', '#3b82f6')
```

### 4. Tailwind Integration
`tailwind.config.ts` references CSS variables:
```typescript
colors: {
  primary: 'var(--color-primary)',
  secondary: 'var(--color-secondary)',
  // ...
}
```

---

## 📝 Usage Examples

### Tailwind Classes
```tsx
// Background colors
<div className="bg-primary">Primary background</div>
<div className="bg-secondary">Secondary background</div>
<div className="bg-accent">Accent background</div>

// Text colors
<h1 className="text-primary">Primary heading</h1>
<p className="text-secondary">Secondary text</p>

// Border colors
<div className="border border-primary">Primary border</div>

// Hover states
<button className="bg-primary hover:bg-primary/90">
  Hover me
</button>

// Opacity variations
<div className="bg-primary/10">10% opacity</div>
<div className="bg-accent/20">20% opacity</div>
```

### CSS Variables (Direct)
```tsx
// Inline styles
<div style={{ backgroundColor: 'var(--color-primary)' }}>
  Custom styled element
</div>

// CSS-in-JS
const styles = {
  button: {
    backgroundColor: 'var(--color-accent)',
    color: 'white',
  }
}
```

### React Hook (Context)
```tsx
import { useColors } from '@/contexts/ColorContext'

export default function MyComponent() {
  const colors = useColors()

  return (
    <div style={{ color: colors.primary_color }}>
      Dynamic color from context
    </div>
  )
}
```

---

## 🎯 Common Patterns

### Primary Button
```tsx
<button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition">
  Book Now
</button>
```

### Success Alert
```tsx
<div className="bg-success/10 border border-success text-success p-4 rounded">
  ✓ Booking confirmed!
</div>
```

### Error Alert
```tsx
<div className="bg-error/10 border border-error text-error p-4 rounded">
  ⚠ Please fill in all required fields
</div>
```

### Card with Primary Border
```tsx
<div className="border-l-4 border-primary bg-white p-6 shadow-lg">
  <h3 className="text-primary font-bold">Featured Program</h3>
  <p className="text-neutral">Description here</p>
</div>
```

### Gradient Background
```tsx
<div className="bg-gradient-to-r from-primary to-accent text-white p-12">
  <h1>Hero Section</h1>
</div>
```

---

## 🔧 Configuration

### Change Colors in Admin Portal
1. Go to `http://localhost:3000/sites/incentivevietnam-in-th`
2. Scroll to "Color System" section
3. Use color pickers or enter hex codes
4. Save changes
5. Colors will update automatically on next page load

### Default Colors (Fallback)
If database is unavailable, these defaults are used:
```typescript
{
  primary_color: '#3b82f6',    // Blue 500
  secondary_color: '#64748b',  // Slate 500
  accent_color: '#f59e0b',     // Amber 500
  neutral_color: '#9ca3af',    // Gray 400
  success_color: '#10b981',    // Emerald 500
  warning_color: '#f59e0b',    // Amber 500
  error_color: '#ef4444',      // Red 500
}
```

---

## 📁 File Structure

```
incentivevietnam.in.th/
├── app/
│   ├── layout.tsx                      # Fetches colors, wraps with ColorProvider
│   └── globals.css                     # Default CSS variables
├── components/
│   └── ColorStyleInjector.tsx          # Injects CSS variables dynamically
├── contexts/
│   └── ColorContext.tsx                # React Context for colors
├── lib/
│   └── supabase.ts                     # getSiteColors() function
├── tailwind.config.ts                  # Tailwind color references
└── COLOR-SYSTEM-GUIDE.md               # This file
```

---

## 🚀 Migration Guide

### Replace Hardcoded Colors
**Before:**
```tsx
<button className="bg-blue-500 text-white">
  Click me
</button>
```

**After:**
```tsx
<button className="bg-primary text-white">
  Click me
</button>
```

### Replace Hex Colors
**Before:**
```tsx
<div style={{ backgroundColor: '#3b82f6' }}>
  Content
</div>
```

**After:**
```tsx
<div style={{ backgroundColor: 'var(--color-primary)' }}>
  Content
</div>
```

---

## 🎨 Design Best Practices

1. **Primary Color**: Use for main brand elements, primary CTAs
2. **Accent Color**: Use sparingly for important actions (Book Now, Sign Up)
3. **Secondary Color**: Use for less prominent elements
4. **Neutral Color**: Use for text, borders, subtle backgrounds
5. **Success/Warning/Error**: Use only for feedback messages

---

## ✅ Testing

Test colors are working:
1. Change colors in Admin Portal
2. Refresh frontend site
3. Colors should update immediately
4. Check with browser DevTools: `getComputedStyle(document.documentElement).getPropertyValue('--color-primary')`

---

**Questions?** Check the code or ask the development team.











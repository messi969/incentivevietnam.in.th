# 🧠 Key Decisions

## Architecture Decisions
| Date | Decision | Reason |
|------|----------|--------|
| 2025-12-28 | Use Next.js 14 App Router | Modern, ISR support, TypeScript first |
| 2025-12-28 | Hardcode Interests/Destinations | SEO-rich content, independent of admin |
| 2025-12-28 | ISR with 60s revalidation | Balance freshness vs performance |
| 2025-12-28 | Port 3001 for frontend | Admin runs on 3000, avoid conflicts |
| 2025-12-28 | Fetch from Admin API | Single source of truth for dynamic data |

## Design Decisions
| Date | Decision | Reason |
|------|----------|--------|
| 2025-12-28 | Tropical Teal color scheme | Travel industry standard, trustworthy |
| 2025-12-28 | Mobile-first responsive | Most traffic from mobile devices |
| 2025-12-28 | Hero with gradient overlay | Premium feel, readability |
| 2025-12-28 | Sticky header | Easy navigation, always accessible |

## Business Logic
| Date | Decision | Reason |
|------|----------|--------|
| 2025-12-28 | Filter programs by interest/destination | User-centric browsing experience |
| 2025-12-28 | Inquiry form on program detail | Capture leads at decision point |
| 2025-12-28 | Featured programs on homepage | Highlight best offerings |
| 2025-12-28 | Trust indicators (stats) | Build credibility immediately |

## Data Flow
| Date | Decision | Reason |
|------|----------|--------|
| 2025-12-28 | Programs & Posts from API | Dynamic, managed in admin |
| 2025-12-28 | Interests hardcoded | SEO content, rarely changes |
| 2025-12-28 | Destinations hardcoded | Rich content, stable data |
| 2025-12-28 | Empty arrays when API fails | Graceful degradation, no crashes |

## Rejected Ideas
| Date | Idea | Why Rejected |
|------|------|--------------|
| 2025-12-28 | Store interests in admin database | Would lose SEO content, overkill for static data |
| 2025-12-28 | Real-time data fetching | ISR is sufficient, better performance |
| 2025-12-28 | Client-side rendering | SEO requirements, slower initial load |

---
*Last updated: 2025-12-28*

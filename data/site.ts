export const siteConfig = {
  // Site Identity
  slug: "incentivevietnam-in-th",
  name: "incentivevietnam.in.th",
  tagline: "Incentive Trip Vietnam",
  description: "จัดทริปองค์กร Team Building เวียดนาม - Corporate Incentive Tours & Team Building",
  domain: "incentivevietnam.in.th",
  primaryColor: "#dc2626",
  
  // Admin Portal API - ต้องตรงกับ slug ใน Admin
  apiUrl: "http://localhost:300/sites/incentivevietnam-in-th/export",
  leadsApiUrl: "http://localhost:3000/api/leads",
  
  // Hero Section
  hero: {
    image: "/images/hero.jpg",
    title: "Incentive Trip Vietnam",
    subtitle: "จัดทริปองค์กร Team Building เวียดนาม"
  },
  
  // Contact Info
  contact: {
    phone: "02-xxx-xxxx",
    email: "info@incentivevietnam.in.th",
    line: "@incentivevietnam"
  },
  
  // Social Media
  social: {
    facebook: 'https://facebook.com/incentivevietnam',
    instagram: 'https://instagram.com/incentivevietnam',
    linkedin: 'https://linkedin.com/company/incentivevietnam',
  },
  
  // ISR Settings
  revalidate: 60, // Revalidate every 60 seconds
  
  // Featured Items
  featured: {
    programsCount: 6,
    postsCount: 3,
  },
}


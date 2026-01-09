import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getSiteColors } from "@/lib/supabase";
import { ColorProvider } from "@/contexts/ColorContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} - ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ['corporate tours', 'incentive travel', 'team building', 'Thailand tours', 'MICE', 'corporate retreats'],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  metadataBase: new URL(`https://${siteConfig.domain}`),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `https://${siteConfig.domain}`,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch site colors from database
  const colors = await getSiteColors()

  // Helper to convert hex to RGB
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`
      : '0 0 0'
  }

  return (
    <html lang="en">
      <head>
        {/* Inject colors server-side to prevent FOUC */}
        <style dangerouslySetInnerHTML={{
          __html: `:root {
            --color-primary: ${colors.primary_color};
            --color-secondary: ${colors.secondary_color};
            --color-accent: ${colors.accent_color};
            --color-neutral: ${colors.neutral_color};
            --color-success: ${colors.success_color};
            --color-warning: ${colors.warning_color};
            --color-error: ${colors.error_color};
            --color-primary-rgb: ${hexToRgb(colors.primary_color)};
            --color-secondary-rgb: ${hexToRgb(colors.secondary_color)};
            --color-accent-rgb: ${hexToRgb(colors.accent_color)};
            --color-neutral-rgb: ${hexToRgb(colors.neutral_color)};
            --color-success-rgb: ${hexToRgb(colors.success_color)};
            --color-warning-rgb: ${hexToRgb(colors.warning_color)};
            --color-error-rgb: ${hexToRgb(colors.error_color)};
          }`
        }} />
      </head>
      <body className={inter.className}>
        <ColorProvider colors={colors}>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ColorProvider>
      </body>
    </html>
  );
}


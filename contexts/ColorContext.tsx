'use client'

import { createContext, useContext, ReactNode } from 'react'

// Color system from database
export interface SiteColors {
  primary_color: string
  secondary_color: string
  accent_color: string
  neutral_color: string
  success_color: string
  warning_color: string
  error_color: string
}

// Default colors (Tailwind-based)
export const defaultColors: SiteColors = {
  primary_color: '#3b82f6',
  secondary_color: '#64748b',
  accent_color: '#f59e0b',
  neutral_color: '#9ca3af',
  success_color: '#10b981',
  warning_color: '#f59e0b',
  error_color: '#ef4444',
}

const ColorContext = createContext<SiteColors>(defaultColors)

export function ColorProvider({
  children,
  colors,
}: {
  children: ReactNode
  colors: SiteColors
}) {
  return (
    <ColorContext.Provider value={colors}>
      {children}
    </ColorContext.Provider>
  )
}

// Hook to use colors
export function useColors() {
  const context = useContext(ColorContext)
  if (!context) {
    return defaultColors
  }
  return context
}











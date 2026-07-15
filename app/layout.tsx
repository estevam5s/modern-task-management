import type React from "react"
import ChatWidgetMount from "@/components/ChatWidgetMount";
import { ScrollFX } from "@/components/scroll-fx";
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Donezo - Project Management Dashboard",
  description: "Plan, prioritize, and accomplish your tasks with ease",
  generator: "v0.app",
  icons: { icon: "/brand-logo.png", shortcut: "/brand-logo.png", apple: "/brand-logo.png" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}><ScrollFX />
        <ThemeProvider defaultTheme="light" storageKey="tasko-theme">
          {children}
        </ThemeProvider>
        <Analytics />
      <ChatWidgetMount appName="TaskFlow" accent="#6366f1" /></body>
    </html>
  )
}

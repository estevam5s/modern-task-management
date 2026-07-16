import type React from "react"
import ChatWidgetMount from "@/components/ChatWidgetMount";
import { ScrollFX } from "@/components/scroll-fx";
import { CookieConsent } from "@/components/cookie-consent";
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

const siteUrl = "https://gerenciamento-tarefas-ten.vercel.app";
const siteTitle = "Donezo · Gestão de tarefas e projetos com quadros, calendário e equipe";
const siteDescription = "Planeje, priorize e conclua suas tarefas com facilidade: quadros Kanban, calendário, colaboração em equipe, analytics e assistente de IA.";
const siteImage = `${siteUrl}/brand-logo.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Donezo",
  title: { default: siteTitle, template: "%s · Donezo" },
  description: siteDescription,
  generator: "v0.app",
  keywords: ["gestão de tarefas", "gerenciamento de projetos", "kanban", "produtividade", "to-do", "calendário", "equipe"],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: { icon: "/brand-logo.png", shortcut: "/brand-logo.png", apple: "/brand-logo.png" },
  openGraph: {
    type: "website", url: siteUrl, siteName: "Donezo", title: siteTitle, description: siteDescription, locale: "pt_BR",
    images: [{ url: siteImage, width: 1024, height: 1024, alt: "Donezo" }],
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription, images: [siteImage] },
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
      <ChatWidgetMount appName="TaskFlow" accent="#6366f1" />
        <CookieConsent /></body>
    </html>
  )
}

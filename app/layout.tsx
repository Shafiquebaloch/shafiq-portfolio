import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

export const metadata: Metadata = {
  title: "Shafiq Bugti - Full Stack Developer",
  description:
    "Personal portfolio of Shafiq Bugti - Full Stack Developer specializing in Next.js, React, TypeScript, and modern web technologies.",
  generator: "v0.app",
  keywords: ["Shafiq Bugti", "Full Stack Developer", "Next.js", "React", "TypeScript", "Portfolio"],
  authors: [{ name: "Shafiq Bugti" }],
  openGraph: {
    title: "Shafiq Bugti - Full Stack Developer",
    description: "Personal portfolio showcasing projects and expertise in modern web development",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

import type { Metadata } from "next"
import type React from "react"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Eduardo Marinho | Desenvolvedor Full-Stack",
  description:
    "Transformando ideias em experiências digitais. Desenvolvedor Full-Stack especializado em React, Next.js e Python.",
  keywords: ["desenvolvedor", "full-stack", "react", "next.js", "portfólio"],
  openGraph: {
    title: "Eduardo Marinho | Desenvolvedor Full-Stack",
    description: "Transformando ideias em experiências digitais.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

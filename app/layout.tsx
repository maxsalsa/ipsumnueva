import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { buildSoftwareApplicationJsonLd } from "@/lib/safeExport.mjs"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

const appJsonLd = buildSoftwareApplicationJsonLd({
  name: "IPSUM Nueva Etapa — Sistema de Gestión Financiera",
  url: "https://ipsumnueva.vercel.app",
  description:
    "Aplicación web integral para administración de movimientos financieros, catálogo de insumos, partidas constructivas, generadores de obra, proyectos y renovaciones.",
  featureList: [
    "Movimientos financieros simples y avanzados",
    "Partidas presupuestarias, catálogo de insumos y generadores de obra",
    "Proyectos constructivos, renovaciones y exportación segura CSV / %PDF-1.4 con sello SHA-256",
  ],
})

export const metadata: Metadata = {
  title: "Sistema de Gestión Financiera",
  description: "Aplicación de gestión de movimientos y proyectos",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}

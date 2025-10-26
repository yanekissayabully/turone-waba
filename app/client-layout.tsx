"use client"

import type React from "react"
import { Analytics } from "@vercel/analytics/next"

interface ClientLayoutProps {
  children: React.ReactNode
  inter: any
}

export default function ClientLayout({ children, inter }: ClientLayoutProps) {
  return (
    <html lang="ru" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              name: "Turone",
              description: "Продажа и установка шин в Казахстане",
              address: {
                "@type": "PostalAddress",
                streetAddress: "проспект Райымбека 278",
                addressLocality: "Алматы",
                addressCountry: "KZ",
              },
              telephone: "+7 (777) 020-64-44",
              email: "info@turone.kz",
            }),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`} style={{ fontFamily: "var(--font-sans)" }}>
        <style jsx global>{`
          :root {
            --font-sans: ${inter.style.fontFamily};
          }
        `}</style>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

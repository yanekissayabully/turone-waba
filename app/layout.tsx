import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import ClientLayout from "./client-layout"

const inter = Inter({ subsets: ["latin", "cyrillic"] })

export const metadata: Metadata = {
  title: "Turone — Продажа и установка шин в Казахстане",
  description:
    "Turone — надёжность на дороге. Продажа автомобильных, грузовых, зимних и летних шин. Профессиональный монтаж и доставка по Казахстану.",
  keywords: "шины, автомобильные шины, грузовые шины, зимние шины, летние шины, монтаж шин, Казахстан, Алматы, Turone",
  openGraph: {
    title: "Turone — Продажа и установка шин в Казахстане",
    description: "Надёжность на дороге начинается с нас. Большой выбор шин, профессиональный монтаж, доставка.",
    type: "website",
    locale: "ru_KZ",
    siteName: "Turone",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <ClientLayout inter={inter}>{children}</ClientLayout>
}

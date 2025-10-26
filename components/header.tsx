"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black backdrop-blur-lg border-b border-white/10"
    >
      <div className="container mx-auto px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Логотип */}
            <div className="w-10 h-10 relative">
              <Image
                src="/logo2.png" // Укажите путь к вашему логотипу
                alt="Turone Logo"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            {/* Текст логотипа (опционально) */}
            <span className="text-2xl font-bold text-white tracking-tight">Turone</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium text-white hover:text-[#f05537] transition-colors">
              Главная
            </a>
            <a href="#about" className="text-sm font-medium text-white hover:text-[#f05537] transition-colors">
              О компании
            </a>
            <a href="#why" className="text-sm font-medium text-white hover:text-[#f05537] transition-colors">
              Почему мы?
            </a>
          </nav>

          <Button
            asChild
            className="bg-[#f05537] hover:bg-[#f05537]/50 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <a href="https://wa.me/77010000000" target="_blank" rel="noopener noreferrer">
              Связаться
            </a>
          </Button>
        </div>
      </div>
    </motion.header>
  )
}
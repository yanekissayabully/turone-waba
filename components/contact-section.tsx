"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Mail, Phone, MessageCircle, Instagram } from "lucide-react"

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Здравствуйте! Меня зовут ${formData.name}. ${formData.message}`
    const whatsappUrl = `https://wa.me/77010000000?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-32 bg-[#2A2A2A]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">Свяжитесь с нами</h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto text-pretty leading-relaxed">
            Оставьте заявку, и наш специалист перезвонит вам
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-[#1F1F1F] border-white/10">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                      Имя
                    </label>
                    <Input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-[#2A2A2A] border-white/10 text-white focus:border-[#FFD300] focus:ring-[#FFD300]"
                      placeholder="Ваше имя"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                      Телефон
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-[#2A2A2A] border-white/10 text-white focus:border-[#FFD300] focus:ring-[#FFD300]"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                      Сообщение
                    </label>
                    <Textarea
                      id="message"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-[#2A2A2A] border-white/10 text-white focus:border-[#FFD300] focus:ring-[#FFD300] min-h-[120px]"
                      placeholder="Расскажите, что вас интересует"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-[#FFD300] hover:bg-[#FFD300]/90 text-[#1F1F1F] font-semibold text-lg py-6"
                  >
                    Отправить
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <Card className="bg-[#1F1F1F] border-white/10 hover:border-[#FFD300]/50 transition-all">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FFD300]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#FFD300]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Адрес</h3>
                  <p className="text-white/70">Казахстан, г. Астана, ул. Абая 25</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1F1F1F] border-white/10 hover:border-[#FFD300]/50 transition-all">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FFD300]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#FFD300]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Почта</h3>
                  <a href="mailto:info@turone.kz" className="text-white/70 hover:text-[#FFD300] transition-colors">
                    info@turone.kz
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1F1F1F] border-white/10 hover:border-[#FFD300]/50 transition-all">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FFD300]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#FFD300]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Телефон</h3>
                  <a href="tel:+77010000000" className="text-white/70 hover:text-[#FFD300] transition-colors">
                    +7 (701) 000-00-00
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1F1F1F] border-white/10">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Мы в соцсетях</h3>
                <div className="flex gap-4">
                  <a
                    href="https://wa.me/77010000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#FFD300]/10 hover:bg-[#FFD300]/20 rounded-lg flex items-center justify-center transition-all group"
                  >
                    <MessageCircle className="w-6 h-6 text-[#FFD300] group-hover:scale-110 transition-transform" />
                  </a>
                  <a
                    href="https://instagram.com/turone"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#FFD300]/10 hover:bg-[#FFD300]/20 rounded-lg flex items-center justify-center transition-all group"
                  >
                    <Instagram className="w-6 h-6 text-[#FFD300] group-hover:scale-110 transition-transform" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

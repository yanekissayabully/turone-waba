"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Wrench, Truck, Package } from "lucide-react"

const features = [
  {
    icon: Wrench,
    title: "Профессиональный шиномонтаж",
    description: "Опытные специалисты и современное оборудование для качественной установки шин",
  },
  {
    icon: Truck,
    title: "Быстрая доставка по Казахстану",
    description: "Оперативная доставка шин в любой город страны с гарантией сохранности",
  },
  {
    icon: Package,
    title: "Большой выбор ведущих брендов",
    description: "Широкий ассортимент автомобильных, грузовых, зимних и летних шин",
  },
]

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="why" ref={ref} className="py-24 lg:py-32 bg-[#1F1F1F]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Почему выбирают <span className="text-[#f05537]">Turone</span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto text-pretty leading-relaxed">
            Мы предлагаем широкий ассортимент качественных шин и профессиональные услуги по их установке и хранению.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-[#2A2A2A] border-white/10 hover:border-[#f05537]/50 transition-all duration-300 group hover:shadow-xl hover:shadow-[#f05537]/10">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-[#f05537]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#f05537]/20 transition-all duration-300">
                    <feature.icon className="w-8 h-8 text-[#f05537]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#f05537] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 text-pretty leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

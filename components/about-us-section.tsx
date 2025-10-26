// "use client"

// import { motion } from "framer-motion"
// import { useInView } from "framer-motion"
// import { useRef } from "react"
// import Image from "next/image"
// import { Award, Users, TrendingUp } from "lucide-react"

// export default function AboutUsSection() {
//   const ref = useRef(null)
//   const isInView = useInView(ref, { once: true })

//   return (
//     <section ref={ref} className="py-20 lg:py-28 bg-white">
//       <div className="container mx-auto px-4 lg:px-8">
//         <motion.div
//           initial={{ y: 30, opacity: 0 }}
//           animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">О компании Turone</h2>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto text-balance">
//             Мы — команда профессионалов, которая заботится о вашей безопасности на дороге
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
//           {/* Image */}
//           <motion.div
//             initial={{ x: -50, opacity: 0 }}
//             animate={isInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl"
//           >
//             <Image
//               src="/modern-tire-shop-with-professional-equipment-and-c.jpg"
//               alt="Turone - современный шинный центр"
//               fill
//               className="object-cover"
//               sizes="(max-width: 1024px) 100vw, 50vw"
//             />
//           </motion.div>

//           {/* Content */}
//           <motion.div
//             initial={{ x: 50, opacity: 0 }}
//             animate={isInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
//             transition={{ duration: 0.6, delay: 0.3 }}
//             className="space-y-6"
//           >
//             <p className="text-lg text-gray-700 leading-relaxed">
//               <strong className="text-gray-900">Turone</strong> — это современная компания, специализирующаяся на продаже
//               и установке шин по всему Казахстану. Мы работаем с ведущими мировыми брендами и предлагаем широкий
//               ассортимент шин для любых условий эксплуатации.
//             </p>

//             <p className="text-lg text-gray-700 leading-relaxed">
//               Наша миссия — обеспечить каждого водителя качественными шинами и профессиональным сервисом. Мы понимаем,
//               что правильный выбор шин — это залог вашей безопасности и комфорта на дороге.
//             </p>

//             <div className="grid sm:grid-cols-3 gap-6 pt-6">
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-[#f05537] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
//                   <Award className="w-8 h-8 text-white" />
//                 </div>
//                 <p className="text-3xl font-bold text-gray-900 mb-1">5+</p>
//                 <p className="text-sm text-gray-600">лет опыта</p>
//               </div>

//               <div className="text-center">
//                 <div className="w-16 h-16 bg-[#f05537] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
//                   <Users className="w-8 h-8 text-white" />
//                 </div>
//                 <p className="text-3xl font-bold text-gray-900 mb-1">10K+</p>
//                 <p className="text-sm text-gray-600">клиентов</p>
//               </div>

//               <div className="text-center">
//                 <div className="w-16 h-16 bg-[#f05537] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
//                   <TrendingUp className="w-8 h-8 text-white" />
//                 </div>
//                 <p className="text-3xl font-bold text-gray-900 mb-1">100%</p>
//                 <p className="text-sm text-gray-600">качество</p>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   )
// }






"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Award, Users, TrendingUp } from "lucide-react"

export default function AboutUsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <section id="about" ref={ref} className="py-12 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            О компании Turone
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto text-balance px-4">
            Мы — команда профессионалов, которая заботится о вашей безопасности на дороге
          </p>
        </motion.div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image - на мобиле сначала картинка */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[300px] sm:h-[350px] lg:h-[500px] w-full rounded-xl lg:rounded-2xl overflow-hidden shadow-lg lg:shadow-2xl order-1 lg:order-1"
          >
            <Image
              src="/modern-tire-shop-with-professional-equipment-and-c.jpg"
              alt="Turone - современный шинный центр"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </motion.div>

          {/* Content - на мобиле после картинки */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4 lg:space-y-6 order-2 lg:order-2"
          >
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              <strong className="text-gray-900">Turone</strong> — это современная компания, специализирующаяся на продаже
              и установке шин по всему Казахстану. Мы работаем с ведущими мировыми брендами и предлагаем широкий
              ассортимент шин для любых условий эксплуатации.
            </p>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Наша миссия — обеспечить каждого водителя качественными шинами и профессиональным сервисом. Мы понимаем,
              что правильный выбор шин — это залог вашей безопасности и комфорта на дороге.
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 lg:pt-6">
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#f05537] rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 shadow-lg">
                  <Award className="w-5 h-5 sm:w-8 sm:h-8 text-white" />
                </div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">5+</p>
                <p className="text-xs sm:text-sm text-gray-600">лет опыта</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#f05537] rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 shadow-lg">
                  <Users className="w-5 h-5 sm:w-8 sm:h-8 text-white" />
                </div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">10K+</p>
                <p className="text-xs sm:text-sm text-gray-600">клиентов</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#f05537] rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 shadow-lg">
                  <TrendingUp className="w-5 h-5 sm:w-8 sm:h-8 text-white" />
                </div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">100%</p>
                <p className="text-xs sm:text-sm text-gray-600">качество</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
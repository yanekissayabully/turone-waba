// "use client"

// import { motion } from "framer-motion"
// import { useInView } from "framer-motion"
// import { useRef } from "react"
// import { MessageCircle, Instagram, MapPin, Phone, Mail } from "lucide-react"

// export default function Footer() {
//   const ref = useRef(null)
//   const isInView = useInView(ref, { once: true })

//   return (
//     <footer id="contact" ref={ref} className="bg-black text-white py-16 lg:py-20">
//       <div className="container mx-auto px-4 lg:px-8">
//         <motion.div
//           initial={{ y: 50, opacity: 0 }}
//           animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
//           transition={{ duration: 0.6 }}
//           className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12"
//         >
//           {/* Company Info */}
//           <div>
//             <div className="flex items-center gap-3 mb-6">
//               <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center shadow-lg shadow-accent/20">
//                 <span className="text-accent-foreground font-bold text-2xl">T</span>
//               </div>
//               <span className="text-2xl font-bold">Turon</span>
//             </div>
//             <p className="text-white/70 mb-6 text-pretty leading-relaxed">
//               Надёжность на дороге начинается с нас. Продажа и установка шин в Казахстане.
//             </p>
//             <div className="flex gap-3">
//               <a
//                 href="https://wa.me/77010000000"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-11 h-11 bg-white/10 hover:bg-accent rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-accent/20"
//                 aria-label="WhatsApp"
//               >
//                 <MessageCircle className="w-5 h-5" />
//               </a>
//               <a
//                 href="https://instagram.com/turon"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-11 h-11 bg-white/10 hover:bg-accent rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-accent/20"
//                 aria-label="Instagram"
//               >
//                 <Instagram className="w-5 h-5" />
//               </a>
//               <a
//                 href="https://2gis.kz"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-11 h-11 bg-white/10 hover:bg-accent rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-accent/20"
//                 aria-label="2ГИС"
//               >
//                 <MapPin className="w-5 h-5" />
//               </a>
//             </div>
//           </div>

//           {/* Contact Info */}
//           <div>
//             <h3 className="text-xl font-bold mb-6">Контакты</h3>
//             <div className="space-y-4 text-white/70">
//               <div className="flex items-start gap-3">
//                 <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
//                 <div>
//                   <p className="text-white font-medium mb-1">Адрес</p>
//                   <p>Казахстан, г. Астана, ул. Абая 25</p>
//                 </div>
//               </div>
//               <div className="flex items-start gap-3">
//                 <Phone className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
//                 <div>
//                   <p className="text-white font-medium mb-1">Телефон</p>
//                   <a href="tel:+77010000000" className="hover:text-accent transition-colors">
//                     +7 (701) 000-00-00
//                   </a>
//                 </div>
//               </div>
//               <div className="flex items-start gap-3">
//                 <Mail className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
//                 <div>
//                   <p className="text-white font-medium mb-1">Email</p>
//                   <a href="mailto:info@turon.kz" className="hover:text-accent transition-colors">
//                     info@turon.kz
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Legal Info */}
//           <div>
//             <h3 className="text-xl font-bold mb-6">Реквизиты</h3>
//             <div className="space-y-3 text-sm text-white/70">
//               <p>
//                 <span className="text-white font-medium">Юридическое наименование:</span>
//                 <br />
//                 ТОО "Turon Tyres"
//               </p>
//               <p>
//                 <span className="text-white font-medium">БИН:</span> 123456789012
//               </p>
//               <p>
//                 <span className="text-white font-medium">Банк:</span> Kaspi Bank
//               </p>
//               <p>
//                 <span className="text-white font-medium">БИК:</span> KASPKZKA
//               </p>
//               <p>
//                 <span className="text-white font-medium">KBE:</span> 17
//               </p>
//               <p>
//                 <span className="text-white font-medium">Номер счёта:</span>
//                 <br />
//                 KZ123456789012345678
//               </p>
//             </div>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={isInView ? { opacity: 1 } : { opacity: 0 }}
//           transition={{ duration: 0.6, delay: 0.3 }}
//           className="border-t border-white/10 pt-8 text-center text-white/50 text-sm"
//         >
//           <p>© {new Date().getFullYear()} ТОО "Turon Tyres". Все права защищены.</p>
//           <p className="mt-2">
//             <a href="/privacy-policy" className="hover:text-accent transition-colors">
//               Политика конфиденциальности
//             </a>
//           </p>
//         </motion.div>
//       </div>
//     </footer>
//   )
// }



"use client"
import React from 'react';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const open2GIS = () => window.open('https://2gis.kz/almaty/search/%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%20%D0%A0%D0%B0%D0%B9%D1%8B%D0%BC%D0%B1%D0%B5%D0%BA%D0%B0%2C%C2%A0278/geo/9430047374980277/76.879301%2C43.257332?m=76.880713%2C43.256495%2F17.43', '_blank');

  return (
    <footer id="contacts" className="bg-black text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Лого + реквизиты */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <div className="flex items-center space-x-2">
              <img
                src="/logo2.png"
                alt="Логотип"
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-cover border border-[#f05537] shadow-sm"
              />
              <span className="text-lg sm:text-xl font-light text-white tracking-wide">
                Turone
              </span>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="space-y-2">
                <p className="font-light text-white">Компания: Turone</p>
                <p className="text-xs sm:text-sm font-light">БИН (ИИН): ----
</p>
                <p className="text-xs sm:text-sm font-light">Банк: АО "Kaspi Bank"
</p>
                <p className="text-xs sm:text-sm font-light">КБе: 19
</p>
                <p className="text-xs sm:text-sm font-light">БИК: CASPKZKA
</p>
                <p className="text-xs sm:text-sm font-light">Номер счёта: ----
</p>
              </div>

              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-[#f05537] mt-1 flex-shrink-0" />
                <span
                  onClick={open2GIS}
                  className="text-xs sm:text-sm font-light hover:text-[#f05537] cursor-pointer"
                >
                  Казахстан, 050009, Алматинская Область, г. Алматы, Проспект Райымбека 278
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#f05537]" />
                <a
                  href="mailto:info@royalflowers.kz"
                  className="text-xs sm:text-sm font-light hover:text-[#f05537] break-all"
                >
                  info@turone.kz
                </a>
              </div>
            </div>
          </div>

          {/* Навигация */}
<div className="space-y-4 sm:space-y-6">
  <h4 className="font-light text-white text-base sm:text-lg">Навигация</h4>
  <ul className="space-y-2 sm:space-y-3 text-sm">
    <li>
      <a href="/#about" className="font-light hover:text-[#f05537] transition-colors">
        О нас
      </a>
    </li>
    <li>
      <Link
        href="/privacy-policy"
        className="font-light hover:text-[#f05537] transition-colors"
      >
        Политика конфиденциальности
      </Link>
    </li>
  </ul>
</div>

          {/* Контакты */}
          <div className="space-y-4 sm:space-y-6">
            <h4 className="font-light text-white text-base sm:text-lg">Контакты</h4>
            <div className="space-y-3 sm:space-y-4 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[#f05537]" />
                <a href="tel:+77711051591" className="font-light hover:text-[#f05537]">
                  +7 (777) 020-64-44
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-[#f05537]" />
                <p className="font-light">24/7</p>
              </div>
                             <div className="flex space-x-4 pt-2">
                  <a href="https://wa.me/77770206444" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                    {/* Иконка WhatsApp */}
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </a>
                  <a href="https://www.instagram.com/turone.kz/?hl=ru" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                    {/* Иконка Instagram */}
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                  </a>
                </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-12 sm:mt-16 pt-8 sm:pt-10">
          <p className="text-xs font-light text-stone-400">© 2025 Turone. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}

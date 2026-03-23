import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import { Pagination, Autoplay } from "swiper/modules"
import { motion } from "framer-motion"
import { Star } from "lucide-react"
import testimonials from "../data/TestimonialData"

export default function TestimonialSection() {
  return (
    <section className="py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50 text-gray-900">
      <div className="max-w-7xl mx-auto px-4">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-blue-600 uppercase font-semibold tracking-wide">
            TESTIMONIAL
          </span>

          <h2 className="text-3xl lg:text-4xl font-bold mt-3">
            What Clients Say
          </h2>

          <p className="text-gray-500 mt-4">
            Hear from the businesses that trust us to bring their vision to life.
          </p>
        </motion.div>

        {/* SLIDER */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 h-full">

                {/* CARD */}
                <div className="h-full bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">

                  {/* USER */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {item.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  {/* TEXT */}
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    “{item.review}”
                  </p>

                  {/* STARS */}
                  <div className="flex gap-1 text-yellow-400">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>

                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

const clients = [
  "c-1.png",
  "c-2.png",
  "c-3.png",
  "c-4.png",
  "c-5.png",
  
   "c-1.png",
  "c-2.png",
  "c-3.png",
  "c-4.png",
  "c-5.png",
  
   "c-1.png",
  "c-2.png",
  "c-3.png",
  "c-4.png",
  "c-5.png",
  
    "c-1.png",
  "c-2.png",
  "c-3.png",
  "c-4.png",
  "c-5.png",
  
];

export default function ClientsSection() {
  return (
    <section className="py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 relative">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-blue-600 uppercase font-semibold tracking-wide">
            OUR CLIENTS
          </span>

          <h2 className="text-3xl lg:text-4xl font-bold mt-3">
            Trusted by Top Businesses
          </h2>

          <p className="text-gray-500 mt-4">
            Our solutions power businesses that rely on innovation, performance, and results.
          </p>
        </motion.div>

        {/* 🔥 Gradient Fade (Left) */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10" />

        {/* 🔥 Gradient Fade (Right) */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10" />

        {/* LOGO SLIDER */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={2}
          loop={true}
          speed={4000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          allowTouchMove={false}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
        >
          {[...clients, ...clients].map((logo, index) => (
            <SwiperSlide key={index}>
              <div className="flex items-center justify-center h-24 group">
                <img
                  src={`/${logo}`}
                  alt="client"
                  className="max-h-12 object-contain opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
       
      </div>
    </section>
  );
}

    
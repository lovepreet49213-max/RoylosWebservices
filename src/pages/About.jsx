import React from "react"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"
import { Link } from "react-router-dom"

import features from "../data/FeaturesData"
import stats from "../data/StatsData"
import TestimonialSection from "./Testimonial"

export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen pt-24">

      <Navbar />

      {/* 🔥 ABOUT SECTION */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}
          <motion.img
            src="/about-1.png"
            alt="about"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl shadow-lg w-full hover:scale-105 transition duration-300"
          />

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wide">
              About Us
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 leading-tight">
              We help businesses grow digitally. We’re not just another digital
              marketing agency—we’re your growth partner.
            </h2>

            <p className="text-gray-600 mt-4 mb-6">
              We are not just a digital agency—we are your growth partner. Our team is
              passionate about helping businesses of all sizes thrive online. Whether
              you're a startup or an established brand, we bring the expertise,
              tools, and creativity to make it happen.
            </p>

            <p className="text-gray-600 mt-4 mb-6">
              We specialize in SEO, Google Ads, Social Media Marketing, Website &
              App Development, and Brand Strategy—all delivered with performance-driven
              strategy and innovative design.
            </p>

            {/* MISSION */}
            <div className="flex items-start gap-4 mt-6 bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition">
              <img src="/mission-icon.png" alt="mission" className="w-12 h-12" />
              <div>
                <h5 className="font-semibold text-gray-900">
                  Our Mission
                </h5>
                <p className="text-gray-600 text-sm mt-1">
                  Empower businesses with innovative digital solutions that drive
                  growth and success.
                </p>
              </div>
            </div>

            {/* BUTTON */}
            <Link
              to="/Contactus"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-blue-600 rounded-full text-white hover:bg-blue-700 transition-all hover:gap-3"
            >
              Learn More
            </Link>
          </motion.div>

        </div>
      </section>

      {/* 🔥 WHY CHOOSE US */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why Choose Us
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              We combine strategy, design, and technology to help your business grow faster.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative group p-[1px] rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
              >
                <div className="h-full bg-white rounded-2xl p-6 flex items-start gap-4 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">

                  <div className="p-3 rounded-xl bg-indigo-100 text-indigo-600">
                    <CheckCircle size={20} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {item}
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      We deliver high-quality solutions tailored to your business needs.
                    </p>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 🔥 STATS */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-center">
            {stats.map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  className="relative group p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
                >
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 h-full flex flex-col items-center justify-center gap-3 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 group-hover:scale-[1.02]">

                    <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                      <Icon size={22} />
                    </div>

                    <h3 className="text-4xl font-bold text-gray-900">
                      {item.value}
                    </h3>

                    <p className="text-gray-500 text-sm">
                      {item.title}
                    </p>

                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* 🔥 TESTIMONIALS */}
      <TestimonialSection />

      {/* 🔥 CLIENTS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">

          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            Trusted by Businesses
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
            {[1, 2, 3, 4].map((item) => (
              <img
                key={item}
                src={`/c-${item}.png`}
                alt="client"
                className="mx-auto h-12 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition"
              />
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  )
}
import React from "react"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"


import steps from "../data/StepsData"

import {
  Code,
  Smartphone,
  Megaphone,
  Search,
  MapPin,
  ArrowRight,
} from "lucide-react"

export default function Services() {
  const services = [
    {
      id: "01",
      title: "Web Design & Development",
      desc: "We create modern, responsive websites tailored to your brand and business goals.",
      link: "/WebDesignandDevelopment",
      icon: Code,
    },
    {
      id: "02",
      title: "App Design & Development",
      desc: "We design and build mobile apps that are intuitive, scalable, and user-focused.",
      link: "/AppDesignandDevelopment",
      icon: Smartphone,
    },
    {
      id: "03",
      title: "Digital Media Marketing",
      desc: "ROI-driven campaigns that boost visibility and drive conversions.",
      link: "/SocialMediaMarketting",
      icon: Megaphone,
    },
    {
      id: "04",
      title: "SEO",
      desc: "We optimize your website to rank higher and drive organic traffic.",
      link: "/Seo",
      icon: Search,
    },
    {
      id: "05",
      title: "Google Business Profile",
      desc: "Improve your local visibility with optimized business listings.",
      link: "/GoogleBusinessProfileManagement",
      icon: MapPin,
    },
  ]

  return (
    <div className="bg-gray-50 min-h-screen pt-24">

      <Navbar />

      {/* 🔥 SERVICES */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4">

          {/* TITLE */}
          <div className="mb-14 max-w-xl">
            <span className="text-blue-600 font-semibold uppercase tracking-wide">
              What we do
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              We perform work to make clients happy.
            </h2>
          </div>

          {/* GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, i) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
                >
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 h-full flex flex-col transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">

                    {/* ICON */}
                    <div className="mb-4">
                      <div className="p-3 rounded-xl bg-blue-100 text-blue-600 inline-block group-hover:scale-110 transition">
                        <Icon size={22} />
                      </div>
                    </div>

                    {/* ID */}
                    <span className="text-gray-400 font-semibold text-sm">
                      {item.id}
                    </span>

                    {/* TITLE */}
                    <h3 className="text-lg font-semibold text-gray-900 mt-2 group-hover:text-blue-600 transition">
                      {item.title}
                    </h3>

                    {/* DESC */}
                    <p className="mt-3 text-sm text-gray-500 flex-1">
                      {item.desc}
                    </p>

                    {/* LINK */}
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-2 mt-4 text-blue-600 font-medium group-hover:gap-3 transition-all"
                    >
                      Read More
                      <ArrowRight size={16} />
                    </Link>

                  </div>
                </motion.div>
              )
            })}
          </div>

        </div>
      </section>

      {/* 🔥 CTA */}
 <section className="py-24 bg-gradient-to-r from-blue-200 via-indigo-300 to-purple-300 text-white relative overflow-hidden">

  {/* 🔥 Glow Background */}
  <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
  <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

  <div className="max-w-4xl mx-auto px-4 text-center relative z-10">

    {/* TITLE */}
    <h2 className="text-3xl md:text-4xl font-bold mb-4">
      Have a Project in Mind?
    </h2>

    {/* SUBTEXT */}
    <p className="text-white/80 mb-8">
      Let’s turn your ideas into powerful digital solutions that drive real results.
    </p>

    {/* BUTTON */}
    <Link
      to="/Contactus"
      className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-full shadow-lg hover:shadow-xl hover:gap-3 hover:scale-105 transition-all duration-300"
    >
      Get In Touch
      <ArrowRight size={18} />
    </Link>

  </div>
</section>

      {/* 🔥 PROCESS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">

          {/* LEFT */}
          <div>
            <span className="text-blue-600 font-semibold uppercase">
              Our Approach
            </span>

            <h2 className="text-3xl font-bold text-gray-900 mt-3">
              How We Bring Your Vision to Life
            </h2>

            <p className="text-gray-600 mt-4">
              We follow a collaborative approach to deliver results that matter.
            </p>

            <Link
              to="/Contactus"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
            >
              Get In Touch
            </Link>
          </div>

          {/* STEPS */}
         {/* STEPS */}
<div className="grid md:grid-cols-2 gap-6">
  {steps.map((step, i) => {
    const Icon = step.icon

    return (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        viewport={{ once: true }}
        className="relative group p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
      >
        {/* INNER CARD */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 flex items-start gap-4 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">

          {/* NUMBER */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold">
              {i + 1}
            </div>
          </div>

          {/* CONTENT */}
          <div className="flex-1">

            {/* ICON */}
            <div className="mb-2">
              <div className="p-2 rounded-lg bg-blue-100 text-blue-600 inline-block group-hover:scale-110 transition">
                <Icon size={18} />
              </div>
            </div>

            {/* TITLE */}
            <h3 className="font-semibold text-gray-900 text-lg">
              {step.title}
            </h3>

            {/* DESC */}
            <p className="text-gray-500 text-sm mt-1">
              {step.desc}
            </p>

          </div>

        </div>
      </motion.div>
    )
  })}
</div>

        </div>
      </section>

      <Footer />
    </div>
  )
}

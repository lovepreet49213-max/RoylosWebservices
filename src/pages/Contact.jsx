import React from "react"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { motion } from "framer-motion"
import { Phone, Mail, Clock, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const location = {
  latitude: 30.680153,
  longitude: 76.722275,
}

export default function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen pt-24 overflow-x-hidden">

      <Navbar />
{/* 🔥 CONTACT INFO */}
<section className="py-20 bg-gradient-to-b from-white to-gray-50">
  <div className="max-w-7xl mx-auto px-4">

    {/* HEADER */}
    <div className="text-center mb-16">
      <span className="text-blue-600 font-semibold uppercase tracking-wide">
        Get In Touch
      </span>

      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
        We’re just a call or message away.
      </h2>

      <p className="text-gray-500 mt-3">
        Reach out to us anytime—we’re here to help your business grow.
      </p>
    </div>

    {/* GRID */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {/* PHONE */}
      <div className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">
        <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl text-center transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">

          <div className="mb-4 flex justify-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600 group-hover:scale-110 transition">
              <Phone size={20} />
            </div>
          </div>

          <h4 className="font-semibold text-gray-900">Phone</h4>

          <a
            href="tel:+919876543210"
            className="text-gray-500 mt-2 block hover:text-blue-600 transition"
          >
            +91 9876543210
          </a>

        </div>
      </div>

      {/* EMAIL */}
      <div className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">
        <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl text-center transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">

          <div className="mb-4 flex justify-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600 group-hover:scale-110 transition">
              <Mail size={20} />
            </div>
          </div>

          <h4 className="font-semibold text-gray-900">Email</h4>

          <a
            href="mailto:royloswebservices@gmail.com"
            className="text-gray-500 mt-2 block hover:text-blue-600 transition"
          >
            royloswebservices@gmail.com
          </a>

        </div>
      </div>

      {/* HOURS */}
      <div className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">
        <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl text-center transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">

          <div className="mb-4 flex justify-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600 group-hover:scale-110 transition">
              <Clock size={20} />
            </div>
          </div>

          <h4 className="font-semibold text-gray-900">Hours</h4>

          <p className="text-gray-500 mt-2">
            Mon - Fri : 8:00 am - 5:00 pm
          </p>

        </div>
      </div>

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

      {/* 🔥 FORM + MAP */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10">

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-md"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Have Any Questions
            </h3>

            <form className="space-y-4">

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="Enter your phone"
                  className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <input
                type="text"
                placeholder="Subject"
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <textarea
                rows="5"
                placeholder="Your message"
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              ></textarea>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>

            </form>
          </motion.div>

          {/* MAP */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow h-[300px] sm:h-[400px] lg:h-full"
          >
            <iframe
              title="Location"
              loading="lazy"
              src={`https://www.google.com/maps?q=${location.latitude},${location.longitude}&z=15&output=embed`}
              className="w-full h-full border-0"
            />
          </motion.div>

        </div>
      </section>

      <Footer />
    </div>
  )
}

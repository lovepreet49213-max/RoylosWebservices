import React from "react";
import { Link } from "react-router-dom";

// Sections

import TestimonialSection from "../pages/Testimonial";
import ClientsSection from "../pages/Clients";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { motion } from "framer-motion";
import services from "../data/ServicesData";
import projects from "../data/ProjectWorkData";
import { ArrowRight } from "lucide-react";



 function HomePage() {
  return (
    <div className="bg-gray-50 text-gray-900">
        <Navbar />

      {/* HERO SECTION */}
    <section className="relative min-h-screen flex items-center justify-center text-white text-center px-4">

  {/* BACKGROUND IMAGE */}
  <div className="absolute inset-0">
    <img
      src="/home-3-slider-1.jpg"
      alt="background"
      className="w-full h-full object-cover"
    />
    {/* DARK OVERLAY */}
    <div className="absolute inset-0 bg-black/60"></div>
  </div>

  {/* CONTENT */}
  <div className="relative max-w-3xl z-10">
    
    <h1 className="text-4xl lg:text-6xl font-bold mb-6">
      Build Your Digital Presence with Confidence
    </h1>

    <p className="text-lg text-white/80 mb-8">
      We create powerful websites, apps, and marketing strategies that help your business grow.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Link
        to="/Contactus"
        className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-200 transition"
      >
        Get Started
      </Link>

      <a
        href="#services"
        className="px-6 py-3 border border-white rounded-lg hover:bg-white/10 transition"
      >
        Our Services
      </a>
    </div>

  </div>
</section>

      {/* ABOUT */}
         <section className="py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT IMAGES */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">

              <img
                src="/about-1.png"
                alt=""
                className="rounded-2xl shadow-lg object-cover w-full"
              />

              <img
                src="/about-2.png"
                alt=""
                className="rounded-2xl shadow-lg object-cover w-full mt-10"
              />

              <img
                src="/about-3.png"
                alt=""
                className="rounded-2xl shadow-lg object-cover w-full"
              />

              <img
                src="/about-4.png"
                alt=""
                className="rounded-2xl shadow-lg object-cover w-full mt-10"
              />
            </div>

            {/* Glow background (premium effect) */}
            <div className="absolute -z-10 top-10 left-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wide">
              About Us
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 leading-tight">
              We drive digital experiences that deliver real results.
            </h2>

            <p className="mt-4 text-gray-600">
              At Demo Web Services, we combine strategy, creativity, and
              technology to empower businesses in the digital space. From startups
              to industry leaders, our mission is to craft tailored digital
              solutions that attract attention and convert it into action.
            </p>

            <p className="mt-4 text-gray-600">
              Based in India, our team brings together developers, designers,
              and marketers to help you stand out in today’s competitive market.
            </p>

            {/* MISSION */}
            <div className="flex items-start gap-4 mt-6">
              <div className="p-3 bg-blue-100 rounded-xl">
                <img
                  src="/mission-icon.png"
                  alt="Mission"
                  className="w-10 h-10"
                />
              </div>

              <div>
                <h5 className="font-semibold text-lg">Our Mission</h5>
                <p className="text-gray-600 text-sm mt-1">
                  Empowering businesses with forward-thinking digital strategies
                  that inspire growth and success.
                </p>
              </div>
            </div>

            {/* BUTTON */}
            <div className="mt-8">
              <Link
                to="/Aboutus"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>

      {/* SERVICES */}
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
          <span className="text-blue-600 font-semibold uppercase tracking-wide">
            SERVICE LIST
          </span>

          <h2 className="text-3xl lg:text-4xl font-bold mt-3">
            What We’re Offering
          </h2>

          <p className="text-gray-500 mt-4">
            We provide modern digital solutions to help your business grow faster and smarter.
          </p>
        </motion.div>

        {/* SERVICES */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
            >
              {/* INNER CARD */}
              <div className="h-full bg-white/90 backdrop-blur-md rounded-2xl p-6 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 group-hover:scale-[1.02]">

                {/* NUMBER */}
                <span className="text-gray-400 text-sm font-semibold">
                  {service.id}
                </span>

                {/* ICON */}
                <div className="my-5">
                  <img
                    src={service.icon}
                    alt={service.title}
                    className="w-12 h-12 p-3 rounded-xl bg-blue-100 transition duration-300 group-hover:scale-110 group-hover:rotate-6"
                  />
                </div>

                {/* TITLE */}
                <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition">
                  {service.title}
                </h4>

                {/* DESC */}
                <p className="text-gray-500 text-sm mb-4">
                  {service.desc}
                </p>

                {/* LINK */}
                <Link
                  to={service.link}
                  className="inline-flex items-center gap-2 text-blue-600 font-medium group-hover:gap-3 transition-all"
                >
                  Read more
                  <ArrowRight size={16} />
                </Link>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>

      {/* PROJECTS / WORK */}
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
          <span className="text-blue-600 font-semibold uppercase tracking-wide">
            READY-TO-USE APPLICATIONS
          </span>

          <h2 className="text-3xl lg:text-4xl font-bold mt-3">
            Work Showcase
          </h2>

          <p className="text-gray-500 mt-4">
            Explore our suite of applications designed to accelerate your business journey.
          </p>
        </motion.div>

        {/* PROJECTS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
              >
                {/* INNER CARD */}
                <div className="h-full bg-white/90 backdrop-blur-md rounded-2xl p-6 text-center transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 group-hover:scale-[1.03]">

                  {/* ICON */}
                  <div className="mb-4 flex justify-center">
                    <div className="p-3 rounded-xl bg-blue-100 text-blue-600 transition group-hover:scale-110 group-hover:rotate-6">
                      <Icon size={24} />
                    </div>
                  </div>

                  {/* TITLE */}
                  <h5 className="font-semibold text-lg mb-2 group-hover:text-blue-600 transition">
                    {item.title}
                  </h5>

                  {/* DESC */}
                  <p className="text-gray-500 text-sm">
                    {item.desc}
                  </p>

                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            to="/Contactus"
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 hover:gap-3 transition-all"
          >
            Contact Us to Get Free Demo
            <ArrowRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>

      {/* TESTIMONIALS */}
      <TestimonialSection />

      {/* CLIENTS */}
      <ClientsSection />

     
      {/* FOOTER */}
      <Footer />
     

    </div>
  );

}
export default HomePage;
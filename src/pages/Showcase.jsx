import React from "react"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import projects from "../data/ProjectWorkData"

export default function WorkShowcase() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-blue-600 font-semibold uppercase tracking-wide">
            READY-TO-USE APPLICATIONS
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
            Work Showcase
          </h2>

          <p className="text-gray-600 mt-4 text-sm sm:text-base">
            Explore our suite of applications designed to accelerate your business journey.
          </p>
        </motion.div>

        {/* PROJECTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="
                group p-6 bg-white rounded-xl shadow
                hover:shadow-2xl transition-all duration-300
                text-center
              "
            >

              {/* ICON */}
              <div className="mb-4 flex justify-center">
                <div className="
                  w-14 h-14 flex items-center justify-center
                  rounded-lg bg-blue-50
                  text-blue-600 text-xl
                  group-hover:scale-110 group-hover:rotate-6
                  transition duration-300
                ">
                  <i className={item.icon}></i>
                </div>
              </div>

              {/* CONTENT */}
              <h5 className="
                font-semibold text-lg mb-2 text-gray-900
                group-hover:text-blue-600 transition
              ">
                {item.title}
              </h5>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>

            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mt-14"
        >
          <Link
            to="/#contact"
            className="
              inline-block px-8 py-3
              bg-blue-600 text-white rounded-lg
              hover:bg-blue-700
              hover:shadow-lg hover:scale-105
              transition-all duration-300
            "
          >
            Contact Us to Get Free Demo Today
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
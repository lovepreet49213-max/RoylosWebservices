import React from "react"
import { Calendar, Clock, ArrowUpRight, CircleCheck } from "lucide-react"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { motion } from "framer-motion"
import blogs from "../data/BlogsData"

export default function BlogsSection() {
  return (
    <div className="bg-gray-50 text-gray-600 min-h-screen pt-24">

      <Navbar />

      {/* 🔥 BLOGS */}
      <section
        id="blogs"
        className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-16"
      >

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h4 className="text-blue-600 text-sm tracking-widest uppercase font-bold">
            Recent Blogs
          </h4>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2">
            Technical Insights
          </h2>
        </motion.div>

        {/* BLOG LIST */}
        <div className="space-y-24 max-w-7xl mx-auto">
          {blogs.map((blog, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-12 gap-8 md:gap-12 items-start group"
            >

              {/* IMAGE */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border bg-white">

                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-[240px] sm:h-[280px] md:h-[320px] object-cover transition duration-500 group-hover:scale-105"
                  />

                  {/* BADGES */}
                  <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                    {blog.badges.map((badge, i) => (
                      <span
                        key={i}
                        className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full shadow"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* META */}
                <div className="flex gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {blog.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {blog.readTime}
                  </div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="lg:col-span-7 space-y-8">

                <div>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                    {blog.title}
                  </h2>

                  <p className="text-gray-600">
                    {blog.description}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">

                  {/* LEARNINGS */}
                  <div>
                    <h3 className="text-sm font-bold text-blue-600 mb-4 uppercase">
                      What you'll learn
                    </h3>

                    <ul className="space-y-3">
                      {blog.learnings.map((item, i) => (
                        <li key={i} className="flex gap-2 text-gray-600">
                          <CircleCheck className="h-4 w-4 text-green-500 mt-1" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={blog.fullArticle}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-blue-600 rounded-full text-white hover:bg-blue-700 hover:gap-3 transition-all"
                    >
                      Read Full Article
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  {/* INSIGHTS */}
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-md border transition hover:shadow-lg">
                    <h3 className="text-sm font-bold text-gray-900 mb-3">
                      {blog.insights.title}
                    </h3>

                    <p className="text-sm text-gray-600 italic">
                      {blog.insights.description}
                    </p>

                    <div className="mt-6 border-t pt-4 space-y-2">
                      {blog.insights.sources.map((src, i) => (
                        <a
                          key={i}
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="block text-xs text-blue-600 hover:underline"
                        >
                          {src.text} ↗
                        </a>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </section>

      <Footer />
    </div>
  )
}
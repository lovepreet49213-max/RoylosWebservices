import React from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Globe, MonitorSmartphone, Rocket, ShieldCheck } from "lucide-react"
import Navbar from "./Navbar"
import Footer from "./Footer"

const highlights = [
  {
    title: "Custom UI and Brand Direction",
    description:
      "We design interfaces around your brand, goals, and audience so the site feels intentional instead of template-driven.",
    icon: Globe,
  },
  {
    title: "Responsive Frontend Build",
    description:
      "Layouts are optimized for mobile, tablet, and desktop with clean structure, fast loading, and consistent interactions.",
    icon: MonitorSmartphone,
  },
  {
    title: "Conversion-Focused Pages",
    description:
      "We shape landing pages, service pages, and calls to action around clear user journeys that help turn traffic into leads.",
    icon: Rocket,
  },
  {
    title: "Performance and Reliability",
    description:
      "We focus on maintainable code, essential SEO basics, and production readiness so the site is easier to grow over time.",
    icon: ShieldCheck,
  },
]

const deliverables = [
  "Discovery session to define business goals and target audience",
  "Wireframes and design direction for key website sections",
  "Responsive development for all major screen sizes",
  "Core SEO-ready structure, metadata, and page hierarchy",
  "Contact and lead-capture sections aligned to conversion goals",
  "Launch support and post-delivery refinement guidance",
]

export default function WebDesignDevelopment() {
  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen pt-24">
      <Navbar />

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.35),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.2),_transparent_35%)]" />
        <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium text-blue-100">
              Web Design & Development
            </span>

            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              High-performing websites built to look sharp and convert.
            </h1>

            <p className="mt-6 max-w-2xl text-white/75 text-lg">
              We plan, design, and build websites that help businesses present
              themselves clearly, load quickly, and guide visitors toward real
              action.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/Contactus"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-7 py-3 font-semibold text-white transition hover:bg-blue-400"
              >
                Start Your Project
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Back to Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl shadow-2xl"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Responsive website design",
                "Business landing pages",
                "Service-focused content structure",
                "SEO-aware build foundation",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-blue-200">
                    Included
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-blue-600 font-semibold uppercase tracking-wide">
              What We Deliver
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">
              A website system that supports growth, not just a homepage.
            </h2>
            <p className="mt-4 text-gray-600">
              This service is suited for businesses that need a credible online
              presence, stronger messaging, and a cleaner path from first visit
              to inquiry.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <div className="inline-flex rounded-2xl bg-blue-100 p-3 text-blue-600">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-gray-600">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[1.2fr,0.8fr] gap-10 items-start">
          <div className="rounded-3xl border border-slate-200 p-8 lg:p-10 shadow-sm">
            <span className="text-blue-600 font-semibold uppercase tracking-wide">
              Scope
            </span>
            <h2 className="mt-3 text-3xl font-bold">
              Typical Web Design & Development deliverables
            </h2>

            <div className="mt-8 grid gap-4">
              {deliverables.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 text-green-600" size={18} />
                  <p className="text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 p-8 lg:p-10 text-white shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-blue-200">
              Best For
            </p>
            <h3 className="mt-4 text-2xl font-semibold">
              Businesses that need a stronger digital first impression
            </h3>
            <p className="mt-4 text-white/75">
              If your current site feels outdated, unclear, or difficult to
              maintain, this service gives you a more modern foundation for
              marketing, lead generation, and credibility.
            </p>

            <div className="mt-8 rounded-2xl bg-white/10 p-5">
              <p className="text-sm text-white/70">
                Need a custom estimate or package breakdown?
              </p>
              <Link
                to="/Contactus"
                className="mt-4 inline-flex items-center gap-2 text-white font-semibold"
              >
                Talk to our team
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

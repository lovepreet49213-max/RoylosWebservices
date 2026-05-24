import React, { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { Facebook, Twitter, Instagram, Linkedin, Menu, X } from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const location = useLocation()

  const navitems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/Aboutus" },
    { name: "Services", path: "/Services" },
    { name: "Blog", path: "/Blog" },
    { name: "Contact", path: "/Contactus" },
  ]

  // Scroll blur
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile on route change
  useEffect(() => setOpen(false), [location.pathname])

  const isActive = (path) =>
    location.pathname.toLowerCase().startsWith(path.toLowerCase())

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/70 shadow-lg py-2"
          : "bg-white py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/">
          <img src="/logonav.png" alt="logo" className="h-14" />
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden lg:flex items-center gap-8 font-medium relative">
          {navitems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative px-2 py-1 transition ${
                isActive(item.path)
                  ? "text-red-600"
                  : "text-gray-700 hover:text-red-600"
              }`}
            >
              {item.name}

              {isActive(item.path) && (
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 h-[2px] w-full bg-red-600 rounded-full"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="hidden lg:flex items-center gap-4">

          {/* SOCIAL */}
          <div className="flex gap-3">

            <a href="https://www.facebook.com/profile.php?id=61590252575966" target="_blank" rel="noreferrer"
              className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 hover:scale-110 transition">
              <Facebook className="text-[#1877F2]" size={18} />
            </a>

            <a href="https://twitter.com/" target="_blank" rel="noreferrer"
              className="p-2 rounded-full bg-sky-100 hover:bg-sky-200 hover:scale-110 transition">
              <Twitter className="text-[#1DA1F2]" size={18} />
            </a>

            <a href="https://www.instagram.com/royloswebservices?igsh=MXV2MzFqdDMzdnprNQ==" target="_blank" rel="noreferrer"
              className="p-2 rounded-full bg-pink-100 hover:bg-pink-200 hover:scale-110 transition">
              <Instagram className="text-pink-500" size={18} />
            </a>

            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"
              className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 hover:scale-110 transition">
              <Linkedin className="text-[#0077B5]" size={18} />
            </a>

          </div>

          {/* CTA */}
          <Link
            to="/Contactus"
            className="px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 hover:scale-105 transition-all shadow-md"
          >
            Let's Talk
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-gray-800"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="lg:hidden overflow-hidden bg-white shadow"
      >
        <div className="flex flex-col gap-4 p-5 text-center">

          {navitems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-lg ${
                isActive(item.path)
                  ? "text-red-600"
                  : "text-gray-700 hover:text-red-600"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* MOBILE CTA */}
          <Link
            to="/Contactus"
            className="mt-3 px-6 py-3 bg-blue-600 text-white rounded-full"
          >
            Let's Talk
          </Link>
        </div>
      </motion.div>
    </header>
  )
}
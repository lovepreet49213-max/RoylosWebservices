import React from "react"
import { Link } from "react-router-dom"
import {
  Facebook,
  Twitter,
  Instagram,
  Phone,
  Mail,
  Clock,
  MapPin,
} from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-20">

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* LOGO + ABOUT */}
          <div>
            <Link to="/">
              <img src="/footerlogo.png" alt="logo" className="h-16 mb-2 " />
            </Link>

            <p className="text-sm leading-relaxed px-1">
              ROYLOS Company is a full-service digital marketing agency providing
              SEO, Google Ads, social media marketing, and website/app development.
              
            </p>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/WebDesignandDevelopment" className="hover:text-white transition">Web Design & Development</Link></li>
              <li><Link to="/AppDesignandDevelopment" className="hover:text-white transition">App Development</Link></li>
              <li><Link to="/SocialMediaMarketting" className="hover:text-white transition">Digital Marketing</Link></li>
              <li><Link to="/Seo" className="hover:text-white transition">SEO</Link></li>
              <li><Link to="/GoogleBusinessProfileManagement" className="hover:text-white transition">Google Profile</Link></li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/Aboutus" className="hover:text-white transition">About Us</Link></li>
              <li><Link to="/Services" className="hover:text-white transition">Services</Link></li>
              <li><Link to="/Blog" className="hover:text-white transition">Blog</Link></li>
              <li><Link to="/Contactus" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get In Touch</h4>

            <a
              href="mailto:royloswebservices@gmail.com"
              className="text-sm mb-2 flex items-center gap-2 hover:text-white transition"
            >
              <Mail size={16} /> royloswebservices@gmail.com
            </a>

            <a
              href="tel:+919876543210"
              className="text-sm mb-2 flex items-center gap-2 hover:text-white transition"
            >
              <Phone size={16} /> +91 9876543210
            </a>

            <p className="text-sm mb-4 flex items-center gap-2">
              <Clock size={16} /> Mon - Fri : 8:00 am - 5:00 pm
            </p>

            {/* SOCIAL */}
            <div className="flex gap-3 mt-3">

              <a
                href="https://www.facebook.com/profile.php?id=61590252575966"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-[#1877F2]/10 hover:bg-[#1877F2]/20 hover:scale-110 transition"
              >
                <Facebook className="text-[#1877F2]" size={18} />
              </a>

              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-[#1DA1F2]/10 hover:bg-[#1DA1F2]/20 hover:scale-110 transition"
              >
                <Twitter className="text-[#1DA1F2]" size={18} />
              </a>

              <a
                href="https://maps.app.goo.gl/"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-red-100 hover:bg-red-200 hover:scale-110 transition"
              >
                <MapPin className="text-red-600" size={18} />
              </a>

              <a
                href="https://www.instagram.com/royloswebservices?igsh=MXV2MzFqdDMzdnprNQ=="
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-pink-100 hover:bg-pink-200 hover:scale-110 transition"
              >
                <Instagram className="text-pink-500" size={18} />
              </a>

            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-700 mt-12"></div>

        {/* BOTTOM */}
        <div className="py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} ROYLOS Web Services. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

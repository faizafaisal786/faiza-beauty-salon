import Link from "next/link";
import { FaInstagram, FaFacebook, FaWhatsapp, FaHeart } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";

const services = [
  "Hydra Facial",
  "Threading",
  "Waxing",
  "Facials",
  "Hair Styling",
  "Bridal Makeup",
  "Skin Treatments",
  "Hair Fashion",
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-950 text-gray-400 pt-16 pb-8 overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500" />
      <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-pink-600/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-56 h-56 rounded-full bg-rose-600/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                <HiSparkles className="text-white text-base" />
              </span>
              <div>
                <p className="font-playfair text-lg font-bold text-white leading-tight">Faiza Beauty</p>
                <p className="text-pink-400 text-xs tracking-widest uppercase">Saloon</p>
              </div>
            </Link>

            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              Your premier luxury beauty destination in Karachi. Transforming looks
              and boosting confidence since 2014.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {[
                { Icon: FaInstagram, href: "#", label: "Instagram" },
                { Icon: FaFacebook, href: "#", label: "Facebook" },
                { Icon: FaWhatsapp, href: "https://wa.me/923001234567", label: "WhatsApp" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-pink-400 hover:border-pink-500/40 hover:bg-pink-500/10 transition-all duration-300"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-pink-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-sm hover:text-pink-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              Contact Info
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="text-pink-400 mt-0.5 flex-shrink-0">📍</span>
                <span>123 Beauty Lane, Suite 101<br />Karachi, Pakistan 75600</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-400 flex-shrink-0">📞</span>
                <a href="tel:+923001234567" className="hover:text-pink-400 transition-colors">
                  +92 300 1234567
                </a>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-400 flex-shrink-0">✉️</span>
                <a href="mailto:info@faizabeauty.com" className="hover:text-pink-400 transition-colors">
                  info@faizabeauty.com
                </a>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-400 flex-shrink-0">🕐</span>
                <div>
                  <p>Mon – Sat: 9 AM – 8 PM</p>
                  <p>Sunday: 10 AM – 6 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <p>© {year} Faiza Beauty Saloon. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <FaHeart className="text-pink-500 text-xs" /> for beauty lovers
          </p>
        </div>
      </div>
    </footer>
  );
}

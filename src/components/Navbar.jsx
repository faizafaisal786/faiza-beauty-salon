"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiSparkles } from "react-icons/hi";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  const navBg = scrolled || !isHome
    ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-pink-100/60"
    : "bg-transparent";

  const logoColor = scrolled || !isHome ? "text-gray-900" : "text-white";
  const linkColor = scrolled || !isHome
    ? "text-gray-700 hover:text-pink-500"
    : "text-white/90 hover:text-white";

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${navBg}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                <HiSparkles className="text-white text-sm" />
              </span>
              <div className={`transition-colors duration-300 ${logoColor}`}>
                <span className="font-playfair text-lg font-bold leading-tight block">
                  Faiza Beauty
                </span>
                <span className={`text-xs tracking-widest uppercase leading-tight block ${scrolled || !isHome ? "text-pink-400" : "text-pink-200"}`}>
                  Saloon
                </span>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${linkColor}`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-pink-500/10"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    {active && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-pink-500" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden md:inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:from-pink-600 hover:to-rose-600 hover:scale-105 transition-all duration-300 shadow-md shadow-pink-300/30"
              >
                Book Now
              </Link>

              <button
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
                className={`md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg transition-colors ${scrolled || !isHome ? "text-gray-700" : "text-white"}`}
              >
                <motion.span
                  animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  className="w-5 h-0.5 bg-current rounded-full transition-all"
                />
                <motion.span
                  animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  className="w-5 h-0.5 bg-current rounded-full"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  className="w-5 h-0.5 bg-current rounded-full transition-all"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-0 right-0 z-30 bg-white/96 backdrop-blur-xl border-b border-pink-100 shadow-xl px-4 py-6 md:hidden"
          >
            <div className="flex flex-col gap-1 mb-6">
              {navLinks.map((link, i) => {
                const active = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors duration-200 ${
                        active
                          ? "bg-pink-50 text-pink-600"
                          : "text-gray-700 hover:bg-pink-50/50 hover:text-pink-500"
                      }`}
                    >
                      {active && (
                        <span className="w-2 h-2 rounded-full bg-pink-500" />
                      )}
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-3.5 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-md"
            >
              Book Appointment
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-20 bg-black/20 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}

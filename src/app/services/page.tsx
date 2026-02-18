"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { serviceCategories } from "@/data/services";
import { FaArrowRight } from "react-icons/fa";

const packages = [
  {
    name: "Essential Glow",
    price: "Rs. 8,000",
    items: ["Normal Facial", "Full Face Threading", "Shampoo Wash"],
    highlight: false,
  },
  {
    name: "Premium Beauty",
    price: "Rs. 15,000",
    items: ["Hydra Facial", "Protein Hair Treatment", "Manicure & Pedicure"],
    highlight: true,
  },
  {
    name: "Luxury Bridal",
    price: "Rs. 25,000+",
    items: ["Full Body Spa", "Hair Fashion Styling", "Bridal Makeup"],
    highlight: false,
  },
];

function SectionHeader({ title, sub }: { title: ReactNode; sub?: string }) {
  return (
    <div className="text-center mb-14">
      <p className="text-pink-500 font-semibold tracking-widest uppercase text-sm mb-3">
        {sub}
      </p>
      <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        {title}
      </h2>
      <div className="section-divider mx-auto" />
    </div>
  );
}

export default function ServicesPage() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? serviceCategories
      : serviceCategories.filter((c) => c.id === active);

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* ── PAGE HERO ─────────────────────────────────────────── */}
      <section className="relative py-20 pink-gradient-bg overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-pink-300/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-56 h-56 rounded-full bg-rose-200/15 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-pink-500 font-semibold tracking-widest uppercase text-sm mb-4"
          >
            Complete Price List
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-5xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Our <span className="gradient-text">Services</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3 }}
            className="section-divider mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto"
          >
            Discover our comprehensive menu of luxury beauty treatments.
            Premium quality at transparent, affordable prices.
          </motion.p>
        </div>
      </section>

      {/* ── FILTER TABS ───────────────────────────────────────── */}
      <section className="sticky top-16 md:top-20 z-30 bg-white/95 backdrop-blur-lg border-b border-pink-100 py-4 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              onClick={() => setActive("all")}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === "all"
                  ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-300/30"
                  : "bg-pink-50 text-gray-600 hover:bg-pink-100"
              }`}
            >
              ✨ All Services
            </button>
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  active === cat.id
                    ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-300/30"
                    : "bg-pink-50 text-gray-600 hover:bg-pink-100"
                }`}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ─────────────────────────────────────── */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map((cat, ci) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: ci * 0.07, duration: 0.5 }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="group glass-card rounded-3xl overflow-hidden shadow-sm hover:shadow-pink-200/50 hover:shadow-xl transition-all duration-300"
                >
                  {/* Card header */}
                  <div
                    className={`bg-gradient-to-br ${cat.color} px-6 pt-6 pb-4`}
                  >
                    <span className="text-4xl mb-3 block">{cat.emoji}</span>
                    <h3 className="font-playfair text-xl font-bold text-gray-900">
                      {cat.label}
                    </h3>
                    <div className="w-10 h-0.5 bg-pink-400 rounded-full mt-2" />
                  </div>

                  {/* Price list */}
                  <div className="px-6 py-5">
                    <ul className="space-y-2.5">
                      {cat.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-center justify-between gap-2 text-sm group/item"
                        >
                          <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">
                            {item.name}
                          </span>
                          <span className="font-semibold text-pink-600 whitespace-nowrap">
                            Rs. {item.price}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-pink-100">
                      <Link
                        href="/contact"
                        className="flex items-center gap-1.5 text-xs font-semibold text-pink-500 hover:text-pink-600 hover:gap-2.5 transition-all duration-200"
                      >
                        Book this service <FaArrowRight className="text-[10px]" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── PACKAGES ──────────────────────────────────────────── */}
      <section className="py-20 pink-gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <SectionHeader
            sub="Save More"
            title={<>Special <span className="gradient-text">Packages</span></>}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-3xl p-8 text-center transition-all duration-300 ${
                  pkg.highlight
                    ? "bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-2xl shadow-pink-400/30 scale-105"
                    : "glass-card shadow-md hover:shadow-lg"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-4 py-1 rounded-full shadow-md">
                    Most Popular
                  </div>
                )}

                <h3
                  className={`font-playfair text-2xl font-bold mb-2 ${
                    pkg.highlight ? "text-white" : "text-gray-900"
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`text-3xl font-bold mb-6 ${
                    pkg.highlight ? "text-white" : "text-pink-600"
                  }`}
                >
                  {pkg.price}
                </p>

                <ul className="space-y-3 mb-8">
                  {pkg.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-2 text-sm ${
                        pkg.highlight ? "text-white/90" : "text-gray-600"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          pkg.highlight ? "bg-white/20" : "bg-pink-100"
                        }`}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 ${
                    pkg.highlight
                      ? "bg-white text-pink-600 hover:bg-pink-50"
                      : "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-300/30"
                  }`}
                >
                  Book Package <FaArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

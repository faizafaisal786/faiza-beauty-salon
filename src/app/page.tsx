"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { FaStar, FaArrowRight, FaCheck } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";

/* ─── Animation Variants ────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─── Data ──────────────────────────────────────────────────── */
const featuredServices = [
  {
    emoji: "✨",
    title: "Hydra Facial",
    desc: "Advanced non-invasive treatment that deeply hydrates, cleanses and rejuvenates your skin for an instant radiant glow.",
    price: "From Rs. 5,000",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&auto=format&fit=crop",
  },
  {
    emoji: "💇‍♀️",
    title: "Hair Styling",
    desc: "Expert stylists craft precision cuts, keratin treatments, balayage and fashion colour to bring your hair vision to life.",
    price: "From Rs. 450",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&auto=format&fit=crop",
  },
  {
    emoji: "👰",
    title: "Bridal Makeup",
    desc: "Flawless, long-lasting bridal looks tailored to your style — from natural elegance to glamorous full-glam perfection.",
    price: "Custom Packages",
    img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80&auto=format&fit=crop",
  },
  {
    emoji: "🌿",
    title: "Skin Treatments",
    desc: "Comprehensive facial treatments including Gold, Pearl, Janssen Whitening and professional Acne & Lifting therapies.",
    price: "From Rs. 1,200",
    img: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&q=80&auto=format&fit=crop",
  },
];

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "10+", label: "Years Experience" },
  { value: "50+", label: "Services Offered" },
  { value: "100%", label: "Satisfaction Rate" },
];

const testimonials = [
  {
    name: "Ayesha Khan",
    role: "Bridal Client",
    review:
      "Faiza Beauty Saloon made my wedding day truly magical. The makeup lasted all night and I received endless compliments. Absolutely exceptional service!",
    rating: 5,
    initial: "A",
  },
  {
    name: "Sana Malik",
    role: "Regular Client",
    review:
      "I've been coming here for Hydra Facials for 2 years. The results are consistently outstanding and the staff treat you like royalty every single visit.",
    rating: 5,
    initial: "S",
  },
  {
    name: "Hira Baig",
    role: "VIP Member",
    review:
      "The Janssen Whitening facial transformed my skin completely. Professional, hygienic, and the prices are incredibly reasonable for the quality offered.",
    rating: 5,
    initial: "H",
  },
];

const galleryPreviews = [
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80&auto=format&fit=crop",
    alt: "Luxury salon interior",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80&auto=format&fit=crop",
    alt: "Professional makeup",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80&auto=format&fit=crop",
    alt: "Hair styling",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80&auto=format&fit=crop",
    alt: "Facial treatment",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&q=80&auto=format&fit=crop",
    alt: "Skincare session",
    span: "",
  },
];

/* ─── Section Wrapper ───────────────────────────────────────── */
function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ─── Page Component ────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=90&auto=format&fit=crop"
            alt="Faiza Beauty Saloon interior"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-pink-400/20 blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-10 w-48 h-48 rounded-full bg-rose-300/15 blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass-dark text-pink-200 text-sm font-medium px-5 py-2 rounded-full mb-8 border border-pink-400/30"
          >
            <HiSparkles className="text-pink-300" />
            Premium Beauty Experience in Karachi
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6"
          >
            Faiza{" "}
            <span className="italic text-pink-300">Beauty</span>
            <br />
            <span className="text-4xl sm:text-5xl md:text-6xl font-medium opacity-90">
              Saloon
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg sm:text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto font-light tracking-wide"
          >
            Luxury Beauty &amp; Skincare Experience — Where every visit is a
            transformation
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg shadow-pink-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/40"
            >
              Book Appointment
              <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 glass-dark text-white border border-white/25 font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              View Services
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-playfair text-3xl font-bold text-pink-300">
                  {s.value}
                </p>
                <p className="text-white/70 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-0.5 h-8 bg-gradient-to-b from-white/50 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── FEATURED SERVICES ─────────────────────────────────── */}
      <Section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.p
              variants={fadeUp}
              className="text-pink-500 font-semibold tracking-widest uppercase text-sm mb-3"
            >
              What We Offer
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              Our{" "}
              <span className="gradient-text">Signature Services</span>
            </motion.h2>
            <motion.div
              variants={fadeUp}
              className="section-divider mx-auto mb-6"
            />
            <motion.p
              variants={fadeUp}
              className="text-gray-500 max-w-2xl mx-auto text-lg"
            >
              Discover our most loved treatments, crafted with premium products
              and delivered by expert professionals.
            </motion.p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((svc, i) => (
              <motion.div
                key={svc.title}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-pink-200/60 hover:shadow-2xl transition-shadow duration-500 cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={svc.img}
                    alt={svc.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width:640px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <span className="absolute top-4 right-4 text-3xl">{svc.emoji}</span>
                </div>

                {/* Body */}
                <div className="p-5 bg-white">
                  <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    {svc.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-pink-600 font-semibold text-sm">
                      {svc.price}
                    </span>
                    <Link
                      href="/services"
                      className="text-xs text-pink-500 font-medium flex items-center gap-1 hover:gap-2 transition-all duration-200"
                    >
                      Learn more <FaArrowRight className="text-[10px]" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold px-8 py-3.5 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-pink-300/30"
            >
              View All Services <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ── GALLERY PREVIEW ───────────────────────────────────── */}
      <Section className="py-24 pink-gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <motion.p
              variants={fadeUp}
              className="text-pink-500 font-semibold tracking-widest uppercase text-sm mb-3"
            >
              Our Portfolio
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              Beauty <span className="gradient-text">Gallery</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="section-divider mx-auto" />
          </div>

          <motion.div
            variants={stagger}
            className="grid grid-cols-3 grid-rows-2 gap-3 h-[420px] sm:h-[520px]"
          >
            {galleryPreviews.map((img, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width:768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-medium">{img.alt}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 border-2 border-pink-500 text-pink-600 font-semibold px-8 py-3.5 rounded-full hover:bg-pink-500 hover:text-white transition-all duration-300 hover:scale-105"
            >
              View Full Gallery <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ── TESTIMONIALS ──────────────────────────────────────── */}
      <Section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <motion.p
              variants={fadeUp}
              className="text-pink-500 font-semibold tracking-widest uppercase text-sm mb-3"
            >
              Client Love
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              What Our Clients <span className="gradient-text">Say</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="section-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6 }}
                className="glass-card rounded-3xl p-8 shadow-md hover:shadow-pink-200/50 hover:shadow-xl transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <FaStar key={j} className="text-yellow-400 text-sm" />
                  ))}
                </div>

                <p className="text-gray-600 italic leading-relaxed mb-6 text-sm">
                  &ldquo;{t.review}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">{t.initial}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                    <p className="text-pink-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────── */}
      <Section className="py-24 pink-gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-14">
            <motion.h2
              variants={fadeUp}
              className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              Why Choose <span className="gradient-text">Us?</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="section-divider mx-auto" />
          </div>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              "Certified & experienced beauty professionals",
              "Premium international product brands",
              "Strict hygiene & sterilisation protocols",
              "Personalised consultation for every client",
              "Modern techniques & latest equipment",
              "Relaxing, luxurious salon environment",
              "Transparent & affordable pricing",
              "Satisfaction guaranteed on every visit",
            ].map((point, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className="flex items-start gap-3 glass-card rounded-2xl p-4 hover:shadow-md transition-shadow duration-300"
              >
                <span className="w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FaCheck className="text-white text-xs" />
                </span>
                <p className="text-gray-700 text-sm">{point}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ── CTA BANNER ────────────────────────────────────────── */}
      <Section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            variants={fadeUp}
            className="relative rounded-3xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1400&q=80&auto=format&fit=crop"
              alt="Book your appointment"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600/90 via-rose-600/80 to-pink-500/70" />

            <div className="relative z-10 text-center py-20 px-6">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">
                Ready for Your Glow-Up?
              </h2>
              <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
                Book your appointment today and let our experts craft your
                perfect look. Walk in as you are, walk out as your best self.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white text-pink-600 font-bold px-8 py-4 rounded-full hover:bg-pink-50 transition-all duration-300 hover:scale-105 shadow-xl"
                >
                  Book Now <FaArrowRight />
                </Link>
                <a
                  href="https://wa.me/923001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white/15 transition-all duration-300 hover:scale-105"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>
    </div>
  );
}

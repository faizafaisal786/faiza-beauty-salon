"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";
import { FaCheck, FaArrowRight } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "10+", label: "Years of Excellence" },
  { value: "50+", label: "Unique Services" },
  { value: "15+", label: "Expert Professionals" },
];

const values = [
  {
    emoji: "🌸",
    title: "Premium Hygiene",
    desc: "We follow international sterilisation standards. Every tool is cleaned and sanitised between every client — no exceptions.",
    color: "from-pink-100 to-rose-50",
  },
  {
    emoji: "👩‍🎓",
    title: "Expert Professionals",
    desc: "Our team undergoes continuous training in the latest international beauty trends, techniques and premium product knowledge.",
    color: "from-violet-100 to-purple-50",
  },
  {
    emoji: "💎",
    title: "Premium Products",
    desc: "We exclusively use high-end, dermatologist-approved products including Janssen, O3+, Matrix and top international brands.",
    color: "from-amber-100 to-yellow-50",
  },
  {
    emoji: "✨",
    title: "Personalised Care",
    desc: "Every client receives a bespoke consultation. We tailor every treatment to your skin type, hair texture, and personal goals.",
    color: "from-teal-100 to-emerald-50",
  },
  {
    emoji: "🏆",
    title: "Proven Results",
    desc: "Hundreds of five-star reviews speak to our transformative treatments. We don't stop until you love what you see.",
    color: "from-orange-100 to-amber-50",
  },
  {
    emoji: "💝",
    title: "Client First Always",
    desc: "Your comfort and satisfaction are our top priority. We create a warm, welcoming space where you can relax and be pampered.",
    color: "from-fuchsia-100 to-pink-50",
  },
];

const commitments = [
  "Spotlessly clean & hygienic environment",
  "Professional expertise with a personal touch",
  "Premium products for superior results",
  "Transparent, honest pricing — no hidden costs",
  "Tailored treatments for every skin & hair type",
  "Punctual & respectful of your time",
  "Bridal & special occasion expertise",
  "Ongoing loyalty rewards for regular clients",
];

function AnimSection({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-24">
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=85&auto=format&fit=crop"
          alt="Faiza Beauty Saloon"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-pink-900/50 to-gray-950/40" />

        <div className="relative z-10 container mx-auto px-4 max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-pink-300 font-semibold tracking-widest uppercase text-sm mb-5"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            About <span className="text-pink-300 italic">Faiza</span>
            <br />
            Beauty Saloon
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/70 text-lg max-w-xl mx-auto"
          >
            A decade of transforming beauty and empowering confidence
            across Karachi
          </motion.p>
        </div>

        {/* Stats */}
        <div className="relative z-10 container mx-auto px-4 max-w-5xl mt-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass-dark rounded-2xl p-5 text-center border border-white/10"
              >
                <p className="font-playfair text-3xl font-bold text-pink-300 mb-1">
                  {s.value}
                </p>
                <p className="text-white/60 text-xs">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR STORY ─────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <AnimSection>
              <motion.div
                variants={fadeUp}
                className="relative rounded-3xl overflow-hidden shadow-2xl shadow-pink-200/30"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=85&auto=format&fit=crop"
                    alt="Our salon experience"
                    fill
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute bottom-6 left-6 glass-card rounded-2xl px-5 py-3 shadow-lg">
                  <p className="font-playfair text-xl font-bold text-gray-900">Est. 2014</p>
                  <p className="text-pink-500 text-xs">A Decade of Beauty</p>
                </div>
              </motion.div>
            </AnimSection>

            {/* Content */}
            <AnimSection>
              <div className="space-y-6">
                <motion.p variants={fadeUp} className="text-pink-500 font-semibold tracking-widest uppercase text-sm">
                  Who We Are
                </motion.p>
                <motion.h2 variants={fadeUp} className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                  More Than a Salon,<br />
                  <span className="gradient-text">A Sanctuary</span>
                </motion.h2>
                <motion.div variants={fadeUp} className="section-divider" />
                <motion.p variants={fadeUp} className="text-gray-600 text-lg leading-relaxed">
                  Faiza Beauty Saloon was born from a passion to bring world-class
                  beauty experiences to every woman in Karachi. Founded in 2014,
                  we have grown from a boutique studio into one of the city&apos;s most
                  trusted luxury beauty destinations.
                </motion.p>
                <motion.p variants={fadeUp} className="text-gray-600 leading-relaxed">
                  Our philosophy rests on three pillars: unparalleled expertise,
                  impeccable hygiene, and deeply personalised care. We believe beauty
                  is not just a service — it is an experience that leaves you feeling
                  elevated, confident, and radiant inside and out.
                </motion.p>
                <motion.p variants={fadeUp} className="text-gray-600 leading-relaxed">
                  Every member of our highly skilled team is a dedicated artist,
                  committed to continuous learning and mastering the latest techniques
                  using only premium, ethically sourced products.
                </motion.p>
                <motion.div variants={fadeUp}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold px-7 py-3.5 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-pink-300/30"
                  >
                    Book an Appointment <FaArrowRight />
                  </Link>
                </motion.div>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ──────────────────────────────────── */}
      <section className="py-20 pink-gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: "🎯",
                title: "Our Mission",
                text: "To provide every client with a transformative, luxurious beauty experience that enhances their natural beauty, boosts their confidence, and leaves them feeling absolutely radiant — through expert skill, premium products, and heartfelt personalised care.",
                gradient: "from-pink-500 to-rose-600",
              },
              {
                icon: "🌟",
                title: "Our Vision",
                text: "To become Pakistan's most celebrated luxury beauty brand — recognised for setting the gold standard in innovative techniques, premium service, and unwavering client satisfaction, while empowering our clients to look and feel their absolute best.",
                gradient: "from-violet-500 to-purple-600",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl hover:shadow-pink-200/40 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl mb-5 shadow-md`}
                >
                  {item.icon}
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <div className="w-10 h-0.5 bg-pink-400 rounded-full mb-4" />
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <p className="text-pink-500 font-semibold tracking-widest uppercase text-sm mb-3">
              Our Difference
            </p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="gradient-text">Us?</span>
            </h2>
            <div className="section-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`bg-gradient-to-br ${v.color} rounded-3xl p-7 shadow-sm hover:shadow-xl hover:shadow-pink-200/30 transition-all duration-300 group`}
              >
                <span className="text-4xl mb-4 block">{v.emoji}</span>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">
                  {v.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMITMENTS ───────────────────────────────────────── */}
      <section className="py-20 pink-gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Commitment <span className="gradient-text">to You</span>
          </h2>
          <div className="section-divider mx-auto mb-12" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto mb-12">
            {commitments.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-3 glass-card rounded-2xl px-5 py-3 text-left"
              >
                <span className="w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center flex-shrink-0">
                  <FaCheck className="text-white text-xs" />
                </span>
                <p className="text-gray-700 text-sm">{c}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xl font-semibold text-gray-900 font-playfair italic mb-6">
              &ldquo;Come as you are, leave as your best self.&rdquo;
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold px-8 py-4 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-pink-300/30"
            >
              Experience the Difference <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

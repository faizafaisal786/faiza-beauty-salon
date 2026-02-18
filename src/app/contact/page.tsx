"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

const contactInfo = [
  {
    Icon: FaMapMarkerAlt,
    title: "Our Address",
    lines: ["123 Beauty Lane, Suite 101", "Karachi, Pakistan 75600"],
    href: null,
    color: "from-pink-500 to-rose-500",
  },
  {
    Icon: FaPhone,
    title: "Phone",
    lines: ["+92 300 1234567"],
    href: "tel:+923001234567",
    color: "from-violet-500 to-purple-500",
  },
  {
    Icon: FaEnvelope,
    title: "Email",
    lines: ["info@faizabeauty.com"],
    href: "mailto:info@faizabeauty.com",
    color: "from-amber-500 to-orange-500",
  },
  {
    Icon: FaClock,
    title: "Opening Hours",
    lines: ["Mon – Sat: 9:00 AM – 8:00 PM", "Sunday: 10:00 AM – 6:00 PM"],
    href: null,
    color: "from-teal-500 to-emerald-500",
  },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "General Inquiry",
  date: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setForm(initialForm);
      setSubmitted(false);
    }, 4000);
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl border border-pink-100 bg-pink-50/40 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-200 text-sm";

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="py-20 pink-gradient-bg relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-48 h-48 rounded-full bg-pink-300/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-56 h-56 rounded-full bg-rose-200/15 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-pink-500 font-semibold tracking-widest uppercase text-sm mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-5xl md:text-6xl font-bold text-gray-900 mb-5"
          >
            Contact <span className="gradient-text">Us</span>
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
            className="text-gray-500 text-lg"
          >
            We&apos;d love to hear from you. Book your appointment or send us a
            message — we respond within hours.
          </motion.p>
        </div>
      </section>

      {/* ── CONTACT INFO CARDS ────────────────────────────────── */}
      <section className="py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-3xl p-6 text-center shadow-sm hover:shadow-xl hover:shadow-pink-200/30 transition-all duration-400 group"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}
                >
                  <item.Icon className="text-white text-lg" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-2">
                  {item.title}
                </h3>
                {item.lines.map((line, li) =>
                  item.href && li === 0 ? (
                    <a
                      key={li}
                      href={item.href}
                      className="text-gray-500 text-xs block hover:text-pink-500 transition-colors"
                    >
                      {line}
                    </a>
                  ) : (
                    <p key={li} className="text-gray-500 text-xs">
                      {line}
                    </p>
                  )
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN SECTION ──────────────────────────────────────── */}
      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* ── FORM ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="glass-card rounded-3xl p-8 md:p-10 shadow-md">
                <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-2">
                  Book an Appointment
                </h2>
                <p className="text-gray-500 text-sm mb-8">
                  Fill in your details below and we&apos;ll confirm your booking
                  within a few hours.
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="text-5xl mb-4">🎉</div>
                    <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-2">
                      Thank You!
                    </h3>
                    <p className="text-gray-500">
                      Your message has been received. We&apos;ll get back to you
                      within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Ayesha Khan"
                          required
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="ayesha@email.com"
                          required
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+92 300 1234567"
                          required
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
                        Service Interested In
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option>General Inquiry</option>
                        <option>Hydra Facial</option>
                        <option>Facials</option>
                        <option>Threading</option>
                        <option>Waxing / Hot Wax</option>
                        <option>Bleach & Skin Polish</option>
                        <option>Cleansing</option>
                        <option>Hair Cutting</option>
                        <option>Hair Treatment</option>
                        <option>Hair Fashion (Keratin/Balayage)</option>
                        <option>Bridal Makeup Package</option>
                        <option>Special Package</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
                        Your Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements or any special requests..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-4 rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-pink-300/30 flex items-center justify-center gap-2"
                    >
                      Send Message ✨
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* ── SIDEBAR ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              {/* WhatsApp CTA */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-7 border border-green-100 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center mb-4 shadow-md">
                  <FaWhatsapp className="text-white text-2xl" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                  Chat on WhatsApp
                </h3>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  Prefer instant messaging? WhatsApp us for quick booking,
                  queries or to share inspiration photos.
                </p>
                <a
                  href="https://wa.me/923001234567?text=Hi%20Faiza%20Beauty%20Saloon%2C%20I%27d%20like%20to%20book%20an%20appointment!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 hover:scale-105 shadow-md"
                >
                  <FaWhatsapp className="text-xl" /> WhatsApp Us Now
                </a>
              </div>

              {/* Map */}
              <div className="rounded-3xl overflow-hidden shadow-md flex-1 min-h-[280px]">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=67.05%2C24.86%2C67.09%2C24.90&layer=mapnik&marker=24.88%2C67.07"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 280 }}
                  loading="lazy"
                  title="Faiza Beauty Saloon Location"
                />
              </div>

              {/* Quick hours card */}
              <div className="glass-card rounded-3xl p-6 shadow-sm">
                <h3 className="font-playfair text-lg font-bold text-gray-900 mb-4">
                  🕐 Opening Hours
                </h3>
                <div className="space-y-2.5 text-sm">
                  {[
                    { day: "Monday", hrs: "9:00 AM – 8:00 PM" },
                    { day: "Tuesday", hrs: "9:00 AM – 8:00 PM" },
                    { day: "Wednesday", hrs: "9:00 AM – 8:00 PM" },
                    { day: "Thursday", hrs: "9:00 AM – 8:00 PM" },
                    { day: "Friday", hrs: "9:00 AM – 8:00 PM" },
                    { day: "Saturday", hrs: "9:00 AM – 8:00 PM" },
                    { day: "Sunday", hrs: "10:00 AM – 6:00 PM" },
                  ].map(({ day, hrs }) => (
                    <div key={day} className="flex justify-between items-center">
                      <span className="text-gray-600">{day}</span>
                      <span className="font-medium text-gray-800">{hrs}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Hair", "Makeup", "Facial", "Skincare"];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80&auto=format&fit=crop",
    alt: "Luxury salon interior",
    cat: "Skincare",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80&auto=format&fit=crop",
    alt: "Professional makeup application",
    cat: "Makeup",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&auto=format&fit=crop",
    alt: "Expert hair styling session",
    cat: "Hair",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&auto=format&fit=crop",
    alt: "Relaxing facial treatment",
    cat: "Facial",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&q=80&auto=format&fit=crop",
    alt: "Advanced skin treatment",
    cat: "Skincare",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1519741347686-c1e331ec3a84?w=600&q=80&auto=format&fit=crop",
    alt: "Elegant bridal makeup",
    cat: "Makeup",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1562322140-8baeeccf3df7?w=600&q=80&auto=format&fit=crop",
    alt: "Vibrant hair colouring",
    cat: "Hair",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1604655785026-45b0fa1a4cdc?w=600&q=80&auto=format&fit=crop",
    alt: "Luxury skincare ritual",
    cat: "Skincare",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80&auto=format&fit=crop",
    alt: "Professional eyelash treatment",
    cat: "Makeup",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80&auto=format&fit=crop",
    alt: "Precision hair cut",
    cat: "Hair",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80&auto=format&fit=crop",
    alt: "Spa & wellness treatment",
    cat: "Facial",
    size: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1583001809875-06e5a6d4e8bc?w=600&q=80&auto=format&fit=crop",
    alt: "Bridal hair & styling",
    cat: "Hair",
    size: "normal",
  },
];

interface GalleryImage {
  src: string;
  alt: string;
  cat: string;
  size: string;
}

function LightBox({ img, onClose }: { img: GalleryImage; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full max-h-[90vh] rounded-2xl overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-pink-500 text-white flex items-center justify-center hover:bg-pink-600 transition-colors text-lg"
        >
          ×
        </button>
        <div className="relative aspect-video">
          <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="90vw" />
        </div>
        <div className="bg-gray-900 px-6 py-4">
          <p className="text-white font-medium">{img.alt}</p>
          <span className="inline-block mt-1 text-xs bg-pink-500/20 text-pink-300 px-3 py-0.5 rounded-full">
            {img.cat}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  const filtered =
    activeFilter === "All"
      ? gallery
      : gallery.filter((g) => g.cat === activeFilter);

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero */}
      <section className="py-20 pink-gradient-bg relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 left-8 w-48 h-48 rounded-full bg-pink-300/20 blur-3xl" />
          <div className="absolute bottom-8 right-8 w-56 h-56 rounded-full bg-rose-200/15 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-pink-500 font-semibold tracking-widest uppercase text-sm mb-4"
          >
            Our Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-5xl md:text-6xl font-bold text-gray-900 mb-5"
          >
            Beauty <span className="gradient-text">Gallery</span>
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
            Explore our portfolio of stunning transformations — artistry,
            precision and beauty on every page.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <div className="sticky top-16 md:top-20 z-20 bg-white/95 backdrop-blur-lg border-b border-pink-100 py-4 shadow-sm">
        <div className="container mx-auto px-4 max-w-7xl flex justify-center gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-300/30"
                  : "bg-pink-50 text-gray-600 hover:bg-pink-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
            >
              {filtered.map((img, i) => (
                <motion.div
                  key={img.src + i}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.06, duration: 0.45 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelected(img)}
                  className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-pink-200/40 transition-all duration-300 break-inside-avoid mb-4"
                >
                  <div
                    className={`relative w-full ${
                      img.size === "tall"
                        ? "aspect-[3/4]"
                        : img.size === "wide"
                        ? "aspect-[16/9]"
                        : "aspect-square"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-white text-sm font-medium leading-tight">{img.alt}</p>
                      <span className="inline-block mt-1.5 text-xs bg-pink-500/80 text-white px-2.5 py-0.5 rounded-full">
                        {img.cat}
                      </span>
                    </div>
                    {/* Zoom icon */}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-gray-800">
                      🔍
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && <LightBox img={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}

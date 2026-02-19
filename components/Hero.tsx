"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background - warm gradient with farm texture */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #2D1B00 0%, #4D3000 30%, #3A5C0A 70%, #2D1B00 100%)",
        }}
      />

      {/* Decorative circles */}
      <div
        className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: "#4D7C0F" }}
      />
      <div
        className="absolute bottom-20 left-20 w-80 h-80 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: "#D4A853" }}
      />

      {/* Farm scene illustration */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <svg viewBox="0 0 800 400" className="w-full h-full" fill="white">
          <path d="M0 300 Q200 200 400 280 Q600 350 800 260 L800 400 L0 400 Z" />
          <circle cx="200" cy="150" r="80" />
          <circle cx="600" cy="120" r="60" />
          <path d="M180 150 L220 150 L200 80 Z" />
          <path d="M580 120 L620 120 L600 60 Z" />
        </svg>
      </div>

      {/* Floating ingredients */}
      {[
        { emoji: "🍅", top: "15%", left: "8%", delay: 0, size: "text-4xl" },
        { emoji: "🌿", top: "20%", right: "10%", delay: 0.5, size: "text-5xl" },
        { emoji: "🧅", top: "70%", left: "5%", delay: 1, size: "text-3xl" },
        { emoji: "🫑", top: "75%", right: "8%", delay: 1.5, size: "text-4xl" },
        { emoji: "🥕", top: "40%", left: "3%", delay: 0.8, size: "text-3xl" },
        { emoji: "🌾", top: "55%", right: "5%", delay: 1.2, size: "text-4xl" },
      ].map((item, i) => (
        <motion.div
          key={i}
          className={`absolute ${item.size} select-none`}
          style={{ top: item.top, left: (item as { left?: string }).left, right: (item as { right?: string }).right }}
          animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: item.delay,
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-source font-semibold mb-8 border"
          style={{ borderColor: "#4D7C0F", color: "#8FAF6C", backgroundColor: "rgba(77,124,15,0.1)" }}
        >
          <span>🌱</span> Est. 2012 · Locally Sourced · Seasonally Inspired
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-playfair text-6xl md:text-8xl font-bold text-cream leading-tight mb-6"
        >
          From Our Farm
          <span
            className="block italic"
            style={{ color: "#D4A853" }}
          >
            to Your Table
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="font-source text-xl md:text-2xl font-light mb-10 max-w-2xl mx-auto"
          style={{ color: "#D4C5A0" }}
        >
          Where every dish tells the story of the soil, the season, and the hands that nurtured it.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#reservation"
            className="font-source font-bold px-8 py-4 rounded-full text-white transition-all duration-300 hover:shadow-2xl hover:scale-105 text-lg"
            style={{ backgroundColor: "#4D7C0F" }}
          >
            Reserve Your Table
          </a>
          <a
            href="#menu"
            className="font-source font-semibold px-8 py-4 rounded-full border-2 transition-all duration-300 hover:bg-white/10 text-lg"
            style={{ borderColor: "#D4A853", color: "#D4A853" }}
          >
            View Seasonal Menu
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { num: "12+", label: "Farm Partners" },
            { num: "48", label: "Seasonal Dishes" },
            { num: "100%", label: "Organic" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="font-playfair text-3xl font-bold"
                style={{ color: "#D4A853" }}
              >
                {stat.num}
              </div>
              <div
                className="font-source text-sm uppercase tracking-wider mt-1"
                style={{ color: "#8FAF6C" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-cream/60" />
        </div>
      </motion.div>
    </section>
  );
}

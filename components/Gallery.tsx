"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const galleryItems = [
  { emoji: "🍽️", label: "Chef's Table", color: "#4D7C0F", tall: true },
  { emoji: "🥗", label: "Spring Harvest Salad", color: "#65A30D", tall: false },
  { emoji: "🌾", label: "Sunfield Farm", color: "#D4A853", tall: false },
  { emoji: "🫕", label: "Winter Stew", color: "#78350F", tall: true },
  { emoji: "🧀", label: "Dairy Selection", color: "#D4A853", tall: false },
  { emoji: "🍅", label: "Heirloom Tomatoes", color: "#92400E", tall: true },
  { emoji: "🥂", label: "Private Dining", color: "#4D7C0F", tall: false },
  { emoji: "🍰", label: "Seasonal Dessert", color: "#78350F", tall: false },
  { emoji: "👨‍🍳", label: "Kitchen Session", color: "#3A5C0A", tall: true },
  { emoji: "🌿", label: "Herb Garden", color: "#65A30D", tall: false },
  { emoji: "🍂", label: "Fall Harvest", color: "#92400E", tall: false },
  { emoji: "🏡", label: "The Barn", color: "#D4A853", tall: true },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      ref={ref}
      className="py-24"
      style={{ backgroundColor: "#F5EDD8" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span
            className="font-source text-sm uppercase tracking-widest font-semibold"
            style={{ color: "#4D7C0F" }}
          >
            A Glimpse Inside
          </span>
          <h2
            className="font-playfair text-5xl md:text-6xl font-bold mt-3 mb-4"
            style={{ color: "#78350F" }}
          >
            Our Gallery
          </h2>
          <p className="font-source text-lg" style={{ color: "#5C3A1E" }}>
            Every image tells a story of seasons, soil, and soulful cooking.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`break-inside-avoid relative overflow-hidden rounded-2xl cursor-pointer ${
                item.tall ? "h-72" : "h-44"
              }`}
              style={{ backgroundColor: item.color }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`${item.tall ? "text-6xl" : "text-4xl"} mb-2`}>
                  {item.emoji}
                </span>
              </div>

              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hovered === i ? 1 : 0 }}
                className="absolute inset-0 flex items-end p-4"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}
              >
                <p className="font-source text-sm font-semibold text-white">
                  {item.label}
                </p>
              </motion.div>

              {/* Texture overlay */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 80%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 font-source font-semibold px-6 py-3 rounded-full border-2 transition-all duration-300 hover:bg-olive hover:text-cream"
            style={{ borderColor: "#4D7C0F", color: "#4D7C0F" }}
          >
            <span>📸</span> Follow us @farmtablebistro
          </a>
        </motion.div>
      </div>
    </section>
  );
}

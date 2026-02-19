"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const farms = [
  {
    name: "Sunfield Farm",
    location: "Hudson Valley, NY",
    specialty: "Heirloom Vegetables",
    emoji: "🥬",
    description:
      "Three generations of the Kowalski family have worked this land since 1942. Their commitment to open-pollinated seeds and soil health is unrivaled.",
    items: ["Heirloom tomatoes", "Leafy greens", "Root vegetables"],
    distance: "28 miles",
    color: "#4D7C0F",
  },
  {
    name: "Blue Ridge Orchard",
    location: "Catskills, NY",
    specialty: "Stone Fruits & Apples",
    emoji: "🍎",
    description:
      "Over 40 varieties of apples, pears, and stone fruits grown using integrated pest management. The Crawford family has been our partner since day one.",
    items: ["Heirloom apples", "Peaches", "Pears", "Plums"],
    distance: "44 miles",
    color: "#78350F",
  },
  {
    name: "Meadow Creek Dairy",
    location: "Delaware County, NY",
    specialty: "Artisan Dairy",
    emoji: "🧀",
    description:
      "Grass-fed Jersey cows produce milk so rich it barely needs processing. Their aged cheddars and fresh chèvre appear on nearly every menu we write.",
    items: ["Fresh milk", "Artisan cheeses", "Cultured butter", "Cream"],
    distance: "35 miles",
    color: "#D4A853",
  },
  {
    name: "Sunrise Grain Co.",
    location: "Schoharie Valley, NY",
    specialty: "Heritage Grains",
    emoji: "🌾",
    description:
      "Ancient wheat varieties grown without synthetic inputs. We mill our own flour from their hard red wheat for every loaf of bread and pasta we make.",
    items: ["Einkorn wheat", "Rye", "Emmer", "Spelt"],
    distance: "52 miles",
    color: "#65A30D",
  },
];

export default function FarmPartners() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="partners"
      ref={ref}
      className="py-24"
      style={{ backgroundColor: "#2D1B00" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            className="font-source text-sm uppercase tracking-widest font-semibold"
            style={{ color: "#8FAF6C" }}
          >
            The Source
          </span>
          <h2
            className="font-playfair text-5xl md:text-6xl font-bold mt-3 mb-6 text-cream"
          >
            Our Farm Partners
          </h2>
          <p className="font-source text-lg max-w-2xl mx-auto" style={{ color: "#D4C5A0" }}>
            These aren&apos;t just suppliers — they&apos;re stewards of the land, artisans of flavor, 
            and the true heart behind every dish we serve.
          </p>
        </motion.div>

        {/* Farm cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {farms.map((farm, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 group"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0"
                  style={{ backgroundColor: farm.color + "33" }}
                >
                  {farm.emoji}
                </div>
                <div>
                  <h3
                    className="font-playfair text-2xl font-bold text-cream"
                  >
                    {farm.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className="font-source text-sm"
                      style={{ color: "#8FAF6C" }}
                    >
                      📍 {farm.location}
                    </span>
                    <span className="text-cream/20">·</span>
                    <span
                      className="font-source text-sm"
                      style={{ color: "#8FAF6C" }}
                    >
                      🚜 {farm.distance} away
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="inline-block font-source text-xs font-semibold px-3 py-1 rounded-full mb-4"
                style={{ backgroundColor: farm.color + "22", color: farm.color }}
              >
                {farm.specialty}
              </div>

              <p
                className="font-source text-sm leading-relaxed mb-5"
                style={{ color: "#C4B08A" }}
              >
                {farm.description}
              </p>

              <div>
                <p
                  className="font-source text-xs uppercase tracking-wider mb-2"
                  style={{ color: "#8FAF6C" }}
                >
                  What they provide:
                </p>
                <div className="flex flex-wrap gap-2">
                  {farm.items.map((item, j) => (
                    <span
                      key={j}
                      className="font-source text-xs px-3 py-1 rounded-full border"
                      style={{ borderColor: "#4D7C0F44", color: "#D4C5A0" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-16"
        >
          <div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border"
            style={{ borderColor: "#4D7C0F66", color: "#8FAF6C" }}
          >
            <span>🌿</span>
            <span className="font-source text-sm">
              We proudly list our farm partners on every menu — transparency is a core value.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

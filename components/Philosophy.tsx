"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const values = [
  {
    icon: "🌱",
    title: "Seed to Plate",
    desc: "We work directly with farmers who share our commitment to sustainable, chemical-free growing practices. Every vegetable, herb, and grain is chosen at peak freshness.",
  },
  {
    icon: "🤝",
    title: "Farm Partnerships",
    desc: "Long-term relationships with 12+ local farms within 50 miles. We pay fair prices, visit regularly, and co-design growing plans around our seasonal menu.",
  },
  {
    icon: "♻️",
    title: "Zero Waste Kitchen",
    desc: "Vegetable scraps become stocks. Spent grain from our bread goes to composting. We measure our success not just by what's on the plate, but what's off the landfill.",
  },
  {
    icon: "👨‍🍳",
    title: "Chef-Driven Creativity",
    desc: "Our chefs visit farms weekly, letting the harvest inspire the menu. No rigid recipes—just fresh thinking and the best of what the land provides each week.",
  },
];

export default function Philosophy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="philosophy"
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: "#FFFAF0" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-farm-pattern opacity-50" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            className="font-source text-sm uppercase tracking-widest font-semibold"
            style={{ color: "#4D7C0F" }}
          >
            Our Philosophy
          </span>
          <h2
            className="font-playfair text-5xl md:text-6xl font-bold mt-3 mb-6"
            style={{ color: "#78350F" }}
          >
            Rooted in the Land
          </h2>
          <p
            className="font-source text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#5C3A1E" }}
          >
            We believe the most nourishing meals begin long before they reach the kitchen. 
            Our philosophy is simple: know your farmer, trust the season, honor the ingredient.
          </p>
        </motion.div>

        {/* Large feature block */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Illustrated farm scene */}
            <div
              className="relative h-80 rounded-3xl overflow-hidden"
              style={{ background: "linear-gradient(135deg, #3A5C0A, #4D7C0F, #65A30D)" }}
            >
              {/* Decorative farm elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🌾</div>
                  <div className="flex gap-4 justify-center text-5xl">
                    <span>🥬</span><span>🍅</span><span>🥕</span>
                  </div>
                </div>
              </div>
              {/* Overlay text */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                <p className="font-playfair text-white text-xl italic">
                  &ldquo;The earth is the source of all nourishment.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3
              className="font-playfair text-3xl font-bold mb-6"
              style={{ color: "#78350F" }}
            >
              A Different Kind of Restaurant
            </h3>
            <p
              className="font-source text-base leading-relaxed mb-4"
              style={{ color: "#5C3A1E" }}
            >
              FarmTable Bistro was born out of frustration with industrial food systems. 
              Our founder, Chef Maria Santos, grew up on a small farm in Vermont and 
              couldn&apos;t reconcile the disconnect between field and fork she saw in 
              city restaurants.
            </p>
            <p
              className="font-source text-base leading-relaxed mb-6"
              style={{ color: "#5C3A1E" }}
            >
              So she came back to basics. Today, 95% of our ingredients travel less 
              than 50 miles. Our menu changes weekly—sometimes daily—based on what&apos;s 
              ready to harvest. That&apos;s not a limitation. That&apos;s the whole point.
            </p>
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                style={{ backgroundColor: "#4D7C0F" }}
              >
                🌿
              </div>
              <div>
                <div className="font-playfair font-bold" style={{ color: "#78350F" }}>
                  Chef Maria Santos
                </div>
                <div className="font-source text-sm" style={{ color: "#4D7C0F" }}>
                  Founder & Executive Chef
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i + 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-olive/10"
            >
              <div className="text-4xl mb-4">{value.icon}</div>
              <h4
                className="font-playfair text-xl font-bold mb-3"
                style={{ color: "#78350F" }}
              >
                {value.title}
              </h4>
              <p
                className="font-source text-sm leading-relaxed"
                style={{ color: "#5C3A1E" }}
              >
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

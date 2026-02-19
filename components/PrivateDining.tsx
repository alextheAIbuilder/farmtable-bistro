"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const packages = [
  {
    name: "The Harvest Table",
    guests: "Up to 12 guests",
    price: "From $150/person",
    icon: "🍽️",
    features: [
      "Private room with farm view",
      "Custom seasonal tasting menu",
      "Paired wine or cocktail experience",
      "Meet the chef & kitchen tour",
      "Personalized menu keepsake",
    ],
  },
  {
    name: "The Barn Gathering",
    guests: "Up to 40 guests",
    price: "From $95/person",
    icon: "🏡",
    features: [
      "Exclusive use of our barn space",
      "Family-style seasonal feast",
      "Farm tour with partner farmers",
      "Cocktail hour with local spirits",
      "Custom floral & décor",
    ],
    featured: true,
  },
  {
    name: "The Kitchen Table",
    guests: "Up to 6 guests",
    price: "From $250/person",
    icon: "👨‍🍳",
    features: [
      "Seated at the chef's counter",
      "7-course interactive tasting",
      "Chef narrates each course",
      "Visit to our kitchen garden",
      "Signed cookbook & apron",
    ],
  },
];

export default function PrivateDining() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="private"
      ref={ref}
      className="py-24"
      style={{ backgroundColor: "#FFFAF0" }}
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
            style={{ color: "#4D7C0F" }}
          >
            Private Events
          </span>
          <h2
            className="font-playfair text-5xl md:text-6xl font-bold mt-3 mb-6"
            style={{ color: "#78350F" }}
          >
            Private Dining
          </h2>
          <p
            className="font-source text-lg max-w-2xl mx-auto"
            style={{ color: "#5C3A1E" }}
          >
            Create unforgettable moments. Whether it&apos;s an intimate dinner or a 
            full farm celebration, we craft experiences as unique as the season.
          </p>
        </motion.div>

        {/* Packages */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`rounded-3xl p-8 relative overflow-hidden transition-all duration-300 hover:scale-105 ${
                pkg.featured
                  ? "text-cream"
                  : "bg-white border border-olive/15 hover:shadow-lg"
              }`}
              style={
                pkg.featured
                  ? { background: "linear-gradient(135deg, #4D7C0F, #3A5C0A)" }
                  : {}
              }
            >
              {pkg.featured && (
                <div
                  className="absolute top-4 right-4 font-source text-xs font-bold px-3 py-1 rounded-full"
                  style={{ backgroundColor: "#D4A853", color: "#2D1B00" }}
                >
                  Most Popular
                </div>
              )}
              <div className="text-5xl mb-4">{pkg.icon}</div>
              <h3
                className={`font-playfair text-2xl font-bold mb-1 ${
                  pkg.featured ? "text-cream" : ""
                }`}
                style={!pkg.featured ? { color: "#78350F" } : {}}
              >
                {pkg.name}
              </h3>
              <p
                className={`font-source text-sm mb-2 ${
                  pkg.featured ? "text-green-100" : ""
                }`}
                style={!pkg.featured ? { color: "#7A5C3E" } : {}}
              >
                {pkg.guests}
              </p>
              <p
                className={`font-playfair text-2xl font-bold mb-6 ${
                  pkg.featured ? "text-yellow-200" : ""
                }`}
                style={!pkg.featured ? { color: "#4D7C0F" } : {}}
              >
                {pkg.price}
              </p>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((f, fi) => (
                  <li
                    key={fi}
                    className={`font-source text-sm flex items-start gap-2 ${
                      pkg.featured ? "text-green-50" : ""
                    }`}
                    style={!pkg.featured ? { color: "#5C3A1E" } : {}}
                  >
                    <span className="mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#reservation"
                className={`block text-center font-source font-bold px-6 py-3 rounded-full transition-all duration-300 ${
                  pkg.featured
                    ? "bg-cream hover:bg-cream/90"
                    : "border-2 hover:bg-olive hover:text-cream"
                }`}
                style={
                  pkg.featured
                    ? { color: "#4D7C0F" }
                    : { borderColor: "#4D7C0F", color: "#4D7C0F" }
                }
              >
                Enquire Now
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="rounded-3xl p-8 text-center"
          style={{ background: "linear-gradient(135deg, #F5EDD8, #EBD9B0)" }}
        >
          <div className="text-4xl mb-4">🎂</div>
          <h3
            className="font-playfair text-3xl font-bold mb-3"
            style={{ color: "#78350F" }}
          >
            Planning a Wedding or Special Occasion?
          </h3>
          <p
            className="font-source text-base mb-6 max-w-xl mx-auto"
            style={{ color: "#5C3A1E" }}
          >
            Our events team can accommodate up to 150 guests for weddings, rehearsal dinners, 
            and milestone celebrations on our beautiful farm grounds.
          </p>
          <a
            href="mailto:events@farmtablebistro.com"
            className="inline-block font-source font-bold px-8 py-4 rounded-full text-cream"
            style={{ backgroundColor: "#78350F" }}
          >
            Contact Events Team
          </a>
        </motion.div>
      </div>
    </section>
  );
}

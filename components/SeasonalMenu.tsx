"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

type Season = "spring" | "summer" | "fall" | "winter";

const seasons: { id: Season; label: string; icon: string; color: string }[] = [
  { id: "spring", label: "Spring", icon: "🌸", color: "#65A30D" },
  { id: "summer", label: "Summer", icon: "☀️", color: "#D4A853" },
  { id: "fall", label: "Fall", icon: "🍂", color: "#92400E" },
  { id: "winter", label: "Winter", icon: "❄️", color: "#4D7C0F" },
];

const menuData: Record<Season, { category: string; items: { name: string; desc: string; price: string }[] }[]> = {
  spring: [
    {
      category: "Starters",
      items: [
        { name: "Pea & Mint Bruschetta", desc: "Crushed spring peas, fresh mint, whipped ricotta, sourdough crostini", price: "$14" },
        { name: "Asparagus Salad", desc: "Shaved raw asparagus, radish, lemon vinaigrette, toasted almonds", price: "$16" },
        { name: "Ramp Soup", desc: "Wild ramp cream soup with crème fraîche & chive oil", price: "$13" },
      ],
    },
    {
      category: "Mains",
      items: [
        { name: "Spring Lamb Chop", desc: "Herb-crusted local lamb, fiddlehead fern fricassee, mint jus", price: "$42" },
        { name: "Morel Mushroom Pasta", desc: "Hand-rolled pappardelle, morel mushrooms, spring truffle, aged pecorino", price: "$34" },
        { name: "Halibut en Papillote", desc: "Pacific halibut, spring vegetables, Meyer lemon, herbs from our garden", price: "$38" },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Strawberry Pavlova", desc: "House meringue, local strawberries, rose cream", price: "$12" },
        { name: "Rhubarb Tart", desc: "Seasonal rhubarb compote, almond frangipane, cardamom ice cream", price: "$11" },
      ],
    },
  ],
  summer: [
    {
      category: "Starters",
      items: [
        { name: "Heirloom Tomato Board", desc: "8 varieties of local tomatoes, burrata, basil oil, sea salt", price: "$18" },
        { name: "Corn Bisque", desc: "Sweet summer corn, smoked butter, pickled jalapeño, herbs", price: "$14" },
        { name: "Zucchini Blossom", desc: "Stuffed squash blossoms, goat cheese, light tempura batter", price: "$16" },
      ],
    },
    {
      category: "Mains",
      items: [
        { name: "Wood-Grilled Chicken", desc: "Free-range chicken, summer succotash, chimichurri, grilled peach", price: "$36" },
        { name: "Lobster Corn Risotto", desc: "Maine lobster, sweet corn, tarragon, preserved lemon", price: "$48" },
        { name: "Eggplant Milanese", desc: "Breaded local eggplant, heritage tomato sauce, garden basil", price: "$28" },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Peach Cobbler", desc: "Stone fruit cobbler, vanilla bean ice cream, candied pecans", price: "$11" },
        { name: "Watermelon Granita", desc: "Farm watermelon granita, mint syrup, lime zest", price: "$9" },
      ],
    },
  ],
  fall: [
    {
      category: "Starters",
      items: [
        { name: "Butternut Squash Soup", desc: "Roasted butternut, brown butter, crispy sage, pepitas", price: "$13" },
        { name: "Wild Mushroom Toast", desc: "Foraged mushroom medley, truffle cream, soft-cooked egg", price: "$17" },
        { name: "Apple Endive Salad", desc: "Local apple, Belgian endive, candied walnuts, blue cheese dressing", price: "$15" },
      ],
    },
    {
      category: "Mains",
      items: [
        { name: "Braised Short Rib", desc: "48-hour braised beef rib, celery root purée, roasted root vegetables", price: "$46" },
        { name: "Duck Confit", desc: "Heritage duck leg, wild mushroom ragout, roasted figs, port wine jus", price: "$44" },
        { name: "Acorn Squash Ravioli", desc: "Hand-made ravioli, ricotta & squash filling, brown butter, amaretti", price: "$32" },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Apple Tarte Tatin", desc: "Caramelized orchard apple, flaky pastry, crème fraîche", price: "$13" },
        { name: "Pear & Ginger Cake", desc: "Warm ginger cake, poached pear, salted caramel sauce", price: "$12" },
      ],
    },
  ],
  winter: [
    {
      category: "Starters",
      items: [
        { name: "Root Vegetable Bisque", desc: "Parsnip, turnip & celeriac, crème fraîche, chive oil", price: "$13" },
        { name: "Citrus Fennel Salad", desc: "Blood orange, shaved fennel, Castelvetrano olives, herb vinaigrette", price: "$14" },
        { name: "Bone Marrow Crostini", desc: "Roasted marrow, pickled shallots, parsley salad, sourdough", price: "$18" },
      ],
    },
    {
      category: "Mains",
      items: [
        { name: "Venison Medallion", desc: "Local venison, braised red cabbage, juniper berry jus, potato gratin", price: "$52" },
        { name: "Roast Beet Wellington", desc: "Golden beet en croûte, lentil duxelles, red wine reduction", price: "$34" },
        { name: "Pan-Seared Cod", desc: "Sustainable cod, white bean cassoulet, preserved lemon, caper butter", price: "$38" },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Chocolate Pot de Crème", desc: "Dark chocolate, candied orange peel, fleur de sel", price: "$12" },
        { name: "Poached Pear", desc: "Spiced red wine poached pear, vanilla mascarpone, hazelnut crumble", price: "$11" },
      ],
    },
  ],
};

export default function SeasonalMenu() {
  const [activeSeason, setActiveSeason] = useState<Season>("spring");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="menu"
      ref={ref}
      className="py-24"
      style={{ background: "linear-gradient(180deg, #FFFAF0 0%, #F5EDD8 100%)" }}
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
            What&apos;s Growing Now
          </span>
          <h2
            className="font-playfair text-5xl md:text-6xl font-bold mt-3 mb-4"
            style={{ color: "#78350F" }}
          >
            Seasonal Menu
          </h2>
          <p className="font-source text-lg" style={{ color: "#5C3A1E" }}>
            Our menu celebrates nature&apos;s calendar. Each season brings new inspiration.
          </p>
        </motion.div>

        {/* Season Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {seasons.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSeason(s.id)}
              className={`font-source font-semibold px-6 py-3 rounded-full border-2 transition-all duration-300 flex items-center gap-2 ${
                activeSeason === s.id ? "text-white" : "bg-transparent"
              }`}
              style={{
                borderColor: s.color,
                backgroundColor: activeSeason === s.id ? s.color : "transparent",
                color: activeSeason === s.id ? "white" : s.color,
              }}
            >
              <span>{s.icon}</span>
              {s.label}
            </button>
          ))}
        </motion.div>

        {/* Menu Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-3 gap-8"
          >
            {menuData[activeSeason].map((category, ci) => (
              <div
                key={ci}
                className="bg-white rounded-3xl p-8 shadow-sm border border-olive/10"
              >
                <h3
                  className="font-playfair text-2xl font-bold mb-6 pb-3 border-b"
                  style={{ color: "#78350F", borderColor: "#4D7C0F33" }}
                >
                  {category.category}
                </h3>
                <div className="space-y-6">
                  {category.items.map((item, ii) => (
                    <div key={ii}>
                      <div className="flex justify-between items-start mb-1">
                        <h4
                          className="font-playfair text-base font-semibold"
                          style={{ color: "#5C2906" }}
                        >
                          {item.name}
                        </h4>
                        <span
                          className="font-source font-bold text-sm ml-4 shrink-0"
                          style={{ color: "#4D7C0F" }}
                        >
                          {item.price}
                        </span>
                      </div>
                      <p
                        className="font-source text-sm leading-relaxed"
                        style={{ color: "#7A5C3E" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="font-source text-sm mb-4" style={{ color: "#7A5C3E" }}>
            ✦ Menu changes weekly based on farm harvests ✦
          </p>
          <a
            href="#reservation"
            className="inline-block font-source font-bold px-8 py-4 rounded-full text-cream transition-all duration-300 hover:shadow-xl hover:scale-105"
            style={{ backgroundColor: "#78350F" }}
          >
            Book Your Experience
          </a>
        </motion.div>
      </div>
    </section>
  );
}

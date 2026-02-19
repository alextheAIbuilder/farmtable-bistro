"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const reviews = [
  {
    name: "Sarah & James Thompson",
    title: "Anniversary Dinner",
    rating: 5,
    text: "Our 10th anniversary dinner at FarmTable was everything we hoped for and more. Chef Maria came to our table to explain each dish — the duck with black truffle was from Meadow Creek farm just 35 miles away. The intimacy, the quality, the story behind every bite. We'll be back every anniversary.",
    initials: "SJ",
    color: "#4D7C0F",
  },
  {
    name: "Marcus Rodriguez",
    title: "Food Critic, Hudson Valley Magazine",
    rating: 5,
    text: "In 20 years reviewing restaurants, FarmTable stands apart not for what they serve but for the honesty of it. When a restaurant can tell you exactly which row in which field your arugula grew — that's not marketing, that's a philosophy. The seasonal tasting menu was flawless.",
    initials: "MR",
    color: "#78350F",
  },
  {
    name: "The Chen Family",
    title: "Private Barn Gathering",
    rating: 5,
    text: "We hosted my father's 70th birthday at the barn and it was magical. The farm tour beforehand set the tone — he actually helped harvest the carrots that appeared in our salad that night. The team handled every detail beautifully. A memory our family will cherish forever.",
    initials: "CF",
    color: "#D4A853",
  },
  {
    name: "Emma Hartwell",
    title: "Regular Guest",
    rating: 5,
    text: "I come here at least once a month and the menu is always different, always surprising. There's a cozy consistency to the experience — the warm bread with cultured butter, the staff who remember your name — but the food is ever-evolving. It's the most exciting restaurant relationship I've ever had.",
    initials: "EH",
    color: "#65A30D",
  },
  {
    name: "David Nguyen",
    title: "Chef & Restaurant Owner",
    rating: 5,
    text: "As a chef myself, I dine here to be inspired. The restraint in their cooking is remarkable — they let the ingredients speak. The morel mushroom pasta last spring was the best pasta I've had in North America. Full stop. And I've eaten in Tokyo, Lyon, and Copenhagen.",
    initials: "DN",
    color: "#3A5C0A",
  },
];

export default function Reviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="reviews"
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
            What Our Guests Say
          </span>
          <h2
            className="font-playfair text-5xl md:text-6xl font-bold mt-3 mb-4"
            style={{ color: "#78350F" }}
          >
            Stories From the Table
          </h2>
          <div className="flex justify-center items-center gap-1 text-2xl mb-2">
            {"★★★★★"}
          </div>
          <p className="font-source text-sm" style={{ color: "#7A5C3E" }}>
            4.9 / 5 · 847 reviews on Google
          </p>
        </motion.div>

        {/* Featured review */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <div
            className="relative rounded-3xl p-10 text-center"
            style={{ background: "linear-gradient(135deg, #F5EDD8, #EBD9B0)" }}
          >
            <div className="text-4xl mb-6">❝</div>
            <p
              className="font-playfair text-xl italic leading-relaxed mb-8"
              style={{ color: "#5C2906" }}
            >
              {reviews[activeIdx].text}
            </p>
            <div className="flex items-center justify-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-playfair font-bold text-white text-sm"
                style={{ backgroundColor: reviews[activeIdx].color }}
              >
                {reviews[activeIdx].initials}
              </div>
              <div className="text-left">
                <div
                  className="font-playfair font-bold"
                  style={{ color: "#78350F" }}
                >
                  {reviews[activeIdx].name}
                </div>
                <div
                  className="font-source text-sm"
                  style={{ color: "#4D7C0F" }}
                >
                  {reviews[activeIdx].title}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Reviewer selector */}
        <div className="flex flex-wrap justify-center gap-3">
          {reviews.map((r, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-source text-sm font-semibold transition-all duration-300 ${
                activeIdx === i ? "text-white" : "bg-white border"
              }`}
              style={
                activeIdx === i
                  ? { backgroundColor: r.color }
                  : { borderColor: "#D4C5A0", color: "#5C3A1E" }
              }
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-bold"
                style={{ backgroundColor: r.color }}
              >
                {r.initials}
              </div>
              {r.name.split("&")[0].trim()}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

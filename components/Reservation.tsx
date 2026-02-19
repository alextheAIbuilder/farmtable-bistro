"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Reservation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "",
    dietary: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="reservation"
      ref={ref}
      className="py-24"
      style={{ background: "linear-gradient(135deg, #2D1B00 0%, #4D3000 50%, #3A5C0A 100%)" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span
            className="font-source text-sm uppercase tracking-widest font-semibold"
            style={{ color: "#8FAF6C" }}
          >
            Secure Your Seat
          </span>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold mt-3 mb-4 text-cream">
            Reserve a Table
          </h2>
          <p className="font-source text-lg" style={{ color: "#D4C5A0" }}>
            We recommend booking at least 2 weeks in advance, especially for weekends.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {submitted ? (
            <div className="text-center py-16">
              <div className="text-7xl mb-6">🌿</div>
              <h3 className="font-playfair text-4xl font-bold text-cream mb-4">
                See You at the Table!
              </h3>
              <p className="font-source text-lg mb-8" style={{ color: "#D4C5A0" }}>
                Thank you, {form.name}! We&apos;ve received your reservation request for{" "}
                {form.date}. We&apos;ll confirm within 24 hours via {form.email}.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="font-source font-bold px-8 py-4 rounded-full"
                style={{ backgroundColor: "#4D7C0F", color: "white" }}
              >
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
            >
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label
                    className="block font-source text-sm font-semibold mb-2"
                    style={{ color: "#8FAF6C" }}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border font-source text-sm bg-white/10 text-cream placeholder-white/30 focus:outline-none focus:border-olive"
                    style={{ borderColor: "#4D7C0F44" }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    className="block font-source text-sm font-semibold mb-2"
                    style={{ color: "#8FAF6C" }}
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border font-source text-sm bg-white/10 text-cream placeholder-white/30 focus:outline-none"
                    style={{ borderColor: "#4D7C0F44" }}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    className="block font-source text-sm font-semibold mb-2"
                    style={{ color: "#8FAF6C" }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl border font-source text-sm bg-white/10 text-cream placeholder-white/30 focus:outline-none"
                    style={{ borderColor: "#4D7C0F44" }}
                  />
                </div>

                {/* Guests */}
                <div>
                  <label
                    className="block font-source text-sm font-semibold mb-2"
                    style={{ color: "#8FAF6C" }}
                  >
                    Number of Guests *
                  </label>
                  <select
                    name="guests"
                    required
                    value={form.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border font-source text-sm bg-white/10 text-cream focus:outline-none"
                    style={{ borderColor: "#4D7C0F44" }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((n) => (
                      <option key={n} value={n} className="text-black">
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label
                    className="block font-source text-sm font-semibold mb-2"
                    style={{ color: "#8FAF6C" }}
                  >
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={form.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border font-source text-sm bg-white/10 text-cream focus:outline-none"
                    style={{ borderColor: "#4D7C0F44" }}
                  />
                </div>

                {/* Time */}
                <div>
                  <label
                    className="block font-source text-sm font-semibold mb-2"
                    style={{ color: "#8FAF6C" }}
                  >
                    Preferred Time *
                  </label>
                  <select
                    name="time"
                    required
                    value={form.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border font-source text-sm bg-white/10 text-cream focus:outline-none"
                    style={{ borderColor: "#4D7C0F44" }}
                  >
                    <option value="" className="text-black">Select a time</option>
                    {["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"].map((t) => (
                      <option key={t} value={t} className="text-black">{t}</option>
                    ))}
                  </select>
                </div>

                {/* Occasion */}
                <div>
                  <label
                    className="block font-source text-sm font-semibold mb-2"
                    style={{ color: "#8FAF6C" }}
                  >
                    Special Occasion?
                  </label>
                  <select
                    name="occasion"
                    value={form.occasion}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border font-source text-sm bg-white/10 text-cream focus:outline-none"
                    style={{ borderColor: "#4D7C0F44" }}
                  >
                    <option value="" className="text-black">None / Not specified</option>
                    {["Birthday", "Anniversary", "Engagement", "Business Dinner", "Family Gathering", "Other"].map((o) => (
                      <option key={o} value={o} className="text-black">{o}</option>
                    ))}
                  </select>
                </div>

                {/* Dietary */}
                <div>
                  <label
                    className="block font-source text-sm font-semibold mb-2"
                    style={{ color: "#8FAF6C" }}
                  >
                    Dietary Requirements
                  </label>
                  <input
                    type="text"
                    name="dietary"
                    value={form.dietary}
                    onChange={handleChange}
                    placeholder="Vegetarian, vegan, allergies..."
                    className="w-full px-4 py-3 rounded-xl border font-source text-sm bg-white/10 text-cream placeholder-white/30 focus:outline-none"
                    style={{ borderColor: "#4D7C0F44" }}
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="mt-6">
                <label
                  className="block font-source text-sm font-semibold mb-2"
                  style={{ color: "#8FAF6C" }}
                >
                  Additional Notes
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Any special requests or preferences..."
                  className="w-full px-4 py-3 rounded-xl border font-source text-sm bg-white/10 text-cream placeholder-white/30 focus:outline-none resize-none"
                  style={{ borderColor: "#4D7C0F44" }}
                />
              </div>

              {/* Submit */}
              <div className="mt-8 text-center">
                <button
                  type="submit"
                  className="font-source font-bold px-12 py-4 rounded-full text-white text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
                  style={{ backgroundColor: "#4D7C0F" }}
                >
                  🌿 Confirm Reservation
                </button>
                <p
                  className="font-source text-xs mt-3"
                  style={{ color: "#8FAF6C" }}
                >
                  We&apos;ll confirm your booking within 24 hours · No credit card required
                </p>
              </div>
            </form>
          )}
        </motion.div>

        {/* Info row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-3 gap-8 mt-12 text-center"
        >
          {[
            { icon: "📍", label: "Location", val: "42 Harvest Lane, Hudson Valley, NY" },
            { icon: "📞", label: "Call Us", val: "(845) 555-0192" },
            { icon: "🕐", label: "Hours", val: "Tue–Sun: 5:00 PM – 10:00 PM" },
          ].map((info, i) => (
            <div key={i}>
              <div className="text-3xl mb-2">{info.icon}</div>
              <div
                className="font-source text-xs uppercase tracking-wider mb-1"
                style={{ color: "#8FAF6C" }}
              >
                {info.label}
              </div>
              <div className="font-source text-sm text-cream">{info.val}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

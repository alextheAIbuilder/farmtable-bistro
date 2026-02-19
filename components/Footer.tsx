"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1A0D00" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌿</span>
              <div>
                <div
                  className="font-playfair text-2xl font-bold text-cream"
                >
                  FarmTable Bistro
                </div>
                <div
                  className="font-source text-xs tracking-widest uppercase"
                  style={{ color: "#4D7C0F" }}
                >
                  Farm-to-Table Restaurant
                </div>
              </div>
            </div>
            <p
              className="font-source text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: "#8A7060" }}
            >
              Rooted in the Hudson Valley, inspired by the seasons. 
              We believe in the transformative power of honest, beautiful food.
            </p>
            <div className="flex gap-4">
              {["Instagram", "Facebook", "Twitter"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="font-source text-xs font-semibold px-4 py-2 rounded-full border transition-colors duration-300 hover:bg-white/10"
                  style={{ borderColor: "#4D7C0F44", color: "#8FAF6C" }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-playfair text-lg font-bold mb-4"
              style={{ color: "#D4A853" }}
            >
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                ["Our Philosophy", "#philosophy"],
                ["Seasonal Menu", "#menu"],
                ["Farm Partners", "#partners"],
                ["Private Dining", "#private"],
                ["Gallery", "#gallery"],
                ["Make a Reservation", "#reservation"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="font-source text-sm transition-colors duration-200 hover:text-cream"
                    style={{ color: "#8A7060" }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-playfair text-lg font-bold mb-4"
              style={{ color: "#D4A853" }}
            >
              Visit Us
            </h4>
            <div className="space-y-4 font-source text-sm" style={{ color: "#8A7060" }}>
              <div>
                <div className="font-semibold text-cream mb-1">Address</div>
                42 Harvest Lane<br />
                Hudson Valley, NY 12534
              </div>
              <div>
                <div className="font-semibold text-cream mb-1">Hours</div>
                Tue–Thu: 5:00–9:30 PM<br />
                Fri–Sat: 5:00–10:30 PM<br />
                Sun: 11:00 AM–9:00 PM<br />
                <span style={{ color: "#92400E" }}>Closed Monday</span>
              </div>
              <div>
                <div className="font-semibold text-cream mb-1">Contact</div>
                (845) 555-0192<br />
                hello@farmtablebistro.com
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: "#2D1B0088" }}
        >
          <p className="font-source text-xs" style={{ color: "#5A4030" }}>
            © {new Date().getFullYear()} FarmTable Bistro. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((link) => (
              <a
                key={link}
                href="#"
                className="font-source text-xs transition-colors duration-200 hover:text-cream"
                style={{ color: "#5A4030" }}
              >
                {link}
              </a>
            ))}
          </div>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="font-source text-xs"
            style={{ color: "#4D7C0F" }}
          >
            🌱 Committed to sustainable practices since 2012
          </motion.p>
        </div>
      </div>
    </footer>
  );
}

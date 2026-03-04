"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const footerSections = [
    {
      title: "Product",
      links: ["Features", "Pricing", "Security", "Roadmap"],
    },
    {
      title: "Company",
      links: ["About", "Blog", "Careers", "Press"],
    },
    {
      title: "Legal",
      links: ["Privacy", "Terms", "License", "Sitemap"],
    },
    {
      title: "Social",
      links: ["Twitter", "GitHub", "LinkedIn", "Discord"],
    },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-gradient-to-b from-white/5 to-transparent py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
            className="md:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                <span className="text-lg font-black">🎬</span>
              </div>
              <span className="font-black bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                MovieAI
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Discover intelligent movie insights powered by advanced AI technology.
            </p>
          </motion.div>

          {/* Links Columns */}
          {footerSections.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col gap-4"
            >
              <h4 className="font-semibold text-white text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {section.links.map((link, linkIdx) => (
                  <motion.a
                    key={linkIdx}
                    href="#"
                    whileHover={{ x: 4 }}
                    className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {link}
                  </motion.a>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400"
        >
          <p>© {currentYear} MovieAI Insight. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-purple-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-purple-400 transition-colors">
              Terms of Service
            </a>
            <div className="flex gap-4 ml-4">
              <motion.a 
                href="#" 
                whileHover={{ y: -2 }}
                className="text-gray-400 hover:text-purple-400 transition-colors"
              >
                ★
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ y: -2 }}
                className="text-gray-400 hover:text-purple-400 transition-colors"
              >
                ◆
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

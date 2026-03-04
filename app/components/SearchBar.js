"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function SearchBar({ onSearch }) {
  const [imdbId, setImdbId] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSearch(imdbId); }} 
          className="relative group w-full">
      <motion.div
        animate={{ boxShadow: focused ? "0 0 40px rgba(168, 85, 247, 0.4)" : "0 0 20px rgba(168, 85, 247, 0.1)" }}
        className="rounded-2xl"
      >
        <input
          type="text"
          placeholder="Enter IMDb ID (e.g. tt0133093)..."
          value={imdbId}
          onChange={(e) => setImdbId(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-white/5 backdrop-blur-xl border border-white/20 hover:border-white/30 px-6 py-4 rounded-2xl 
                     outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300
                     placeholder:text-gray-400 text-white font-medium text-lg"
        />
      </motion.div>
      <motion.button 
        type="submit" 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-pink-600 
                   hover:from-purple-500 hover:to-pink-500 px-8 py-2 rounded-xl text-sm font-bold 
                   transition-all active:scale-95 shadow-lg shadow-purple-500/30 hover:shadow-pink-500/30"
      >
        Analyze
      </motion.button>
    </form>
  );
}
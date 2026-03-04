"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReviewList({ reviews }) {
  const [currentPage, setCurrentPage] = useState(0);
  const reviewsPerPage = 4;
  
  if (!reviews || reviews.length === 0) return null;

  const totalPages = Math.ceil(reviews.length / reviewsPerPage);
  const currentReviews = reviews.slice(
    currentPage * reviewsPerPage,
    (currentPage + 1) * reviewsPerPage
  );

  const nextPage = () => setCurrentPage((prev) => (prev + 1) % totalPages);
  const prevPage = () => setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="mt-12 w-full px-4 pb-8"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <span className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full"></span>
          <h3 className="text-2xl font-bold">Audience Reviews</h3>
        </div>
        
        {/* Pagination Controls */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400 font-mono tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/10">
            {currentPage + 1} / {totalPages}
          </span>
          <div className="flex gap-2">
            <motion.button 
              onClick={prevPage}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button 
              onClick={nextPage}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Grid Display (2 rows, 2 columns) */}
      <div className="relative min-h-[440px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="grid grid-cols-1 md:grid-cols-2 grid-rows-2 gap-4"
          >
            {currentReviews.map((r, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4, borderColor: "rgb(168, 85, 247)" }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl 
                           flex flex-col justify-between h-[240px] group hover:shadow-2xl hover:shadow-purple-500/20 transition-all"
              >
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 
                                  flex items-center justify-center text-sm font-bold shadow-lg shadow-purple-500/20 flex-shrink-0"
                    >
                      {r.author.charAt(0).toUpperCase()}
                    </motion.div>
                    <div className="min-w-0">
                      <p className="font-bold text-white text-sm truncate">{r.author}</p>
                      <p className="text-xs text-gray-400">Reviewer</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed line-clamp-3 overflow-hidden overflow-ellipsis">
                    "{r.content}"
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 flex justify-end flex-shrink-0">
                  <span className="text-xs text-purple-400 font-semibold whitespace-nowrap">Review</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
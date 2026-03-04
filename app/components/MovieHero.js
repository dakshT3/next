import { motion } from "framer-motion";

export default function MovieHero({ movie }) {
  return (
    <div className="relative w-full flex flex-col items-center py-8">
      {/* Animated Background Glow */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-0 -z-10 w-96 h-96 opacity-30 blur-[120px] bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
      />
      <div className="absolute top-32 -z-10 w-80 h-80 opacity-20 blur-[100px] bg-blue-600 rounded-full" />
      
      <motion.h2 
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 mb-6 tracking-tight text-center"
      >
        {movie.Title}
      </motion.h2>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center items-center gap-4 text-sm font-semibold tracking-wider uppercase mb-10"
      >
        <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white">{movie.Year}</span>
        <span className="px-4 py-2 rounded-full bg-yellow-500/20 border border-yellow-500/50 text-yellow-300 flex items-center gap-2">{movie.imdbRating} ⭐</span>
        <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white">{movie.Runtime}</span>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.05, rotateY: 5 }}
        className="relative group"
      >
        <motion.div 
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -inset-2 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-3xl blur-xl"
        />
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="relative w-64 md:w-80 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-sm"
        />
      </motion.div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-10 text-center text-lg text-gray-200 max-w-2xl leading-relaxed font-light"
      >
        "{movie.Plot}"
      </motion.p>
    </div>
  );
}
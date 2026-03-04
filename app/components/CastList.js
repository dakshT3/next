import { motion } from "framer-motion";

export default function CastList({ cast }) {
  if (!cast || cast.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="mt-12 w-full"
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="w-2 h-8 bg-gradient-to-b from-pink-500 to-purple-500 rounded-full"></span>
        <h3 className="text-2xl font-bold">Cast & Crew</h3>
      </div>
      <div className="flex overflow-x-auto gap-4 py-6 px-1">
        {cast.map((c, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center w-28 shrink-0 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 + 0.5 }}
            whileHover={{ y: -8 }}
          >
            <div className="relative w-24 h-32 rounded-2xl overflow-hidden mb-3">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20 group-hover:from-pink-500/40 group-hover:to-purple-500/40 transition-all duration-300 z-10"></div>
              {c.profile_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w200${c.profile_path}`}
                  alt={c.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-gray-400 text-xs">
                  No Photo
                </div>
              )}
            </div>
            <p className="text-sm text-center font-semibold line-clamp-2 text-white group-hover:text-pink-300 transition-colors">{c.name}</p>
            <p className="text-xs text-center text-gray-400 line-clamp-1 mt-1">{c.character}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
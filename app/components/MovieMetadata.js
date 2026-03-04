import { motion } from "framer-motion";

export default function MovieMetadata({ movie }) {
  const metadata = [
    { label: "Director", value: movie.Director, icon: "🎬" },
    { label: "Writer", value: movie.Writer, icon: "✍️" },
    { label: "Box Office", value: movie.BoxOffice || 'N/A', icon: "💰" },
    { label: "Awards", value: movie.Awards || 'None', icon: "🏆" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl"
    >
      {metadata.map((item, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 + idx * 0.1 }}
          className="flex items-start gap-4 group"
        >
          <div className="text-2xl mt-1">{item.icon}</div>
          <div className="flex-1">
            <p className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-1">{item.label}</p>
            <p className="text-white font-medium line-clamp-2">{item.value}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
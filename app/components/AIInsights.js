import { useState } from "react";
import { motion } from "framer-motion";

export default function AIInsights({ movie }) {
  const [insights, setInsights] = useState(null);
  const [generatingInsights, setGeneratingInsights] = useState(false);

  const handleGenerateInsights = async () => {
    if (!movie?.reviews?.length) return;
    
    setGeneratingInsights(true);
    try {
      const res = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ movie: movie }), 
      });
      const data = await res.json();
      setInsights(data);
    } catch (err) {
      console.error("Failed to fetch insights", err);
    } finally {
      setGeneratingInsights(false);
    }
  };

  if (!movie?.reviews?.length) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="mt-12 w-full flex flex-col items-center"
    >
      {!insights && (
        <motion.button
          onClick={handleGenerateInsights}
          disabled={generatingInsights}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 
                     transition-all rounded-full font-bold flex items-center gap-3 shadow-2xl shadow-purple-500/40 
                     disabled:opacity-50 disabled:cursor-not-allowed text-lg"
        >
          {generatingInsights ? (
            <>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              Analyzing Reviews...
            </>
          ) : (
            <>✨ Generate AI Insights</>
          )}
        </motion.button>
      )}

      {insights && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 border-b border-white/10 pb-6">
            <h3 className="text-2xl font-bold flex items-center gap-3">🧠 AI Audience Analysis</h3>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase whitespace-nowrap ${
                insights.sentiment === "Positive"
                  ? "bg-green-500/20 text-green-300 border border-green-500/50"
                  : insights.sentiment === "Negative"
                  ? "bg-red-500/20 text-red-300 border border-red-500/50"
                  : "bg-blue-500/20 text-blue-300 border border-blue-500/50"
              }`}
            >
              {insights.sentiment}
            </motion.span>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-200 leading-relaxed mb-8 text-lg"
          >
            {insights.summary}
          </motion.p>

          {insights.keyInsights?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-sm text-purple-400 uppercase tracking-widest font-bold mb-4">Key Takeaways</h4>
              <ul className="space-y-3">
                {insights.keyInsights.map((insight, idx) => (
                  <motion.li 
                    key={idx} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-pink-400 mt-1 font-bold text-lg">✓</span>
                    <span className="text-gray-200">{insight}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
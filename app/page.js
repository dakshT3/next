"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "./components/HeroSection";
import SearchBar from "./components/SearchBar";
import Skeleton from "./components/Skeleton";
import MovieHero from "./components/MovieHero";
import MovieMetadata from "./components/MovieMetadata";
import AIInsights from "./components/AIInsights";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";

export default function Home() {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const fetchMovie = async (imdbId) => {
    setLoading(true);
    setError("");
    setMovie(null);
    setHasSearched(true);

    try {
      const res = await fetch(`/api/movie?imdbId=${imdbId}`);
      const data = await res.json();

      if (data.Error) {
        setError(data.Error || "Movie not found");
      } else {
        setMovie(data);
      }
    } catch (err) {
      setError("Failed to fetch movie. Try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full">
      {/* Hero Section */}
      {!hasSearched ? (
        <HeroSection />
      ) : null}

      {/* Search & Results Section */}
      <section className={`w-full ${!hasSearched ? "bg-white/5 backdrop-blur-md border-t border-white/10" : "pt-8"}`}>
        <div className={`${!hasSearched ? "max-w-7xl mx-auto px-4 py-16" : "max-w-4xl mx-auto px-4 py-8"}`}>
          {/* Search Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex flex-col items-center gap-6 ${!hasSearched ? "mb-12" : "mb-8"}`}
          >
            {!hasSearched && (
              <div className="text-center mb-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-2 text-white">Ready to Explore?</h2>
                <p className="text-gray-400 text-lg">Enter any IMDb ID and get instant AI insights</p>
              </div>
            )}
            
            <div className="w-full max-w-lg">
              <SearchBar onSearch={fetchMovie} />
            </div>
          </motion.div>

          {/* Loading State */}
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-6 py-12"
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Analyzing Movie...</h3>
                <p className="text-gray-400">Gathering data and generating insights</p>
              </div>
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-full max-w-md"
                >
                  <Skeleton className="h-12 w-full rounded-xl" />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Error State */}
          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex justify-center"
            >
              <div className="px-8 py-6 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-300 font-semibold backdrop-blur-md shadow-2xl max-w-lg text-center">
                <div className="text-3xl mb-2">⚠️</div>
                {error}
              </div>
            </motion.div>
          )}

          {/* Results Section */}
          {movie && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="space-y-12"
            >
              {/* Movie Hero Section */}
              <div className="pt-8 border-t border-white/10">
                <MovieHero movie={movie} />
              </div>

              {/* Metadata Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <MovieMetadata movie={movie} />
              </motion.div>

              {/* AI Insights Section */}
              <div className="py-8 border-t border-white/10">
                <AIInsights movie={movie} />
              </div>

              {/* Cast Section */}
              {movie.cast && movie.cast.length > 0 && (
                <div className="py-8 border-t border-white/10">
                  <CastList cast={movie.cast} />
                </div>
              )}

              {/* Reviews Section */}
              {movie.reviews && movie.reviews.length > 0 && (
                <div className="py-8 border-t border-white/10">
                  <ReviewList reviews={movie.reviews} />
                </div>
              )}

              {/* Back to Search */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="flex justify-center pt-8 border-t border-white/10"
              >
                <motion.button
                  onClick={() => {
                    setMovie(null);
                    setHasSearched(false);
                    setError("");
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full font-semibold transition-all"
                >
                  ← Search Another Movie
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {/* Empty State */}
          {!movie && !loading && !error && hasSearched && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">🎭</div>
              <p className="text-gray-400 text-lg font-light">No results found. Try a different IMDb ID</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Features Section (When on Hero) */}
      {!hasSearched && (
        <section id="discover" className="max-w-7xl mx-auto px-4 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to discover and analyze movies with AI-powered insights
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🎬", title: "Movie Details", desc: "Access detailed information about any movie" },
              { icon: "💬", title: "Review Analysis", desc: "See what audiences really think" },
              { icon: "🧠", title: "AI Sentiment", desc: "Advanced sentiment analysis and categorization" },
              { icon: "👥", title: "Cast Info", desc: "Learn about actors and their roles" },
              { icon: "📊", title: "Data Driven", desc: "Real-time IMDb data and statistics" },
              { icon: "⚡", title: "Instant Results", desc: "Get comprehensive insights in seconds" },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-purple-500/50 transition-all"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
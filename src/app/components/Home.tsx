import { Search, MapPin, Star, Bell, SlidersHorizontal, ArrowUpDown, PlayCircle } from "lucide-react";
import { movies, Movie } from "../data";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomeProps {
  onMovieSelect: (movie: Movie) => void;
}

export function Home({ onMovieSelect }: HomeProps) {
  return (
    <div className="pb-32 pt-14 px-6 min-h-screen bg-[#0f0f13] text-white">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            CineMax
          </h1>
          <button className="flex items-center text-gray-400 text-xs mt-1 hover:text-white transition-colors">
            <MapPin size={12} className="mr-1 text-purple-500" />
            <span>New York, USA</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-[#1a1a20] border border-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Bell size={20} className="text-gray-300" />
                <div className="absolute top-4 right-16 w-2 h-2 bg-red-500 rounded-full border border-[#0f0f13]" />
            </button>
            <button className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 p-[2px]">
            <div className="w-full h-full rounded-full bg-[#1a1a20] flex items-center justify-center">
                <span className="font-bold text-sm">JD</span>
            </div>
            </button>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="mb-8">
        <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
            type="text"
            placeholder="Search movies..."
            className="w-full bg-[#1a1a20] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 shadow-inner"
            />
        </div>
        <div className="flex gap-4">
            <button className="flex-1 flex items-center justify-center gap-2 bg-[#1a1a20] py-3 rounded-xl border border-white/5 text-gray-400 text-sm hover:bg-white/5 hover:text-white transition-colors">
                <SlidersHorizontal size={16} />
                <span>Filter</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 bg-[#1a1a20] py-3 rounded-xl border border-white/5 text-gray-400 text-sm hover:bg-white/5 hover:text-white transition-colors">
                <ArrowUpDown size={16} />
                <span>Sort</span>
            </button>
        </div>
      </div>

      {/* Now Showing */}
      <div className="mb-6 flex justify-between items-end">
        <h2 className="text-xl font-bold">Now Showing</h2>
        <button className="text-purple-400 text-sm font-medium hover:text-purple-300">See All</button>
      </div>

      {/* Movie Carousel */}
      <div className="flex flex-col gap-6 pb-8">
        {movies.map((movie) => (
          <motion.div
            key={movie.id}
            className="bg-[#1a1a20]/50 backdrop-blur-md border border-white/5 rounded-3xl p-4 flex gap-4 overflow-hidden relative group"
            whileTap={{ scale: 0.98 }}
            onClick={() => onMovieSelect(movie)}
          >
             {/* Glassmorphism accent */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all duration-500" />
            
            <div className="w-32 h-44 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg relative">
              <ImageWithFallback
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center text-yellow-500 text-xs font-bold border border-white/10">
                <Star size={10} fill="currentColor" className="mr-1" />
                {movie.rating}
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-between py-1 z-10">
                <div>
                    <h3 className="text-xl font-bold mb-1 line-clamp-1">{movie.title}</h3>
                    <p className="text-gray-400 text-sm mb-3">{movie.genre}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                         <span className="text-[10px] px-2 py-1 rounded-lg bg-white/5 text-gray-300 border border-white/5">{movie.duration}</span>
                         <span className="text-[10px] px-2 py-1 rounded-lg bg-white/5 text-gray-300 border border-white/5">{movie.language}</span>
                    </div>
                </div>
                
                <div className="flex gap-2 mt-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onMovieSelect(movie);
                        }}
                        className="flex-1 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-xs font-bold shadow-lg shadow-purple-900/20"
                    >
                        Book Now
                    </button>
                    <button
                        onClick={(e) => e.stopPropagation()}
                        className="w-10 flex items-center justify-center bg-[#2a2a35] rounded-xl text-gray-300 hover:text-white border border-white/10"
                    >
                        <PlayCircle size={18} />
                    </button>
                </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

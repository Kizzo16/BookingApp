import { ChevronLeft, Star, Clock, Globe } from "lucide-react";
import { Movie } from "../data";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface MovieDetailsProps {
  movie: Movie;
  onBack: () => void;
  onBook: () => void;
}

export function MovieDetails({ movie, onBack, onBook }: MovieDetailsProps) {
  const dates = ["Today", "Tomorrow", "Wed 14", "Thu 15"];
  const times = ["10:00 AM", "1:30 PM", "4:45 PM", "8:00 PM"];
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTime, setSelectedTime] = useState(3);

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white relative">
      {/* Hero Image */}
      <div className="relative h-[50vh] w-full">
        <div className="absolute top-0 left-0 right-0 p-6 z-30 flex justify-between items-center pt-14">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10"
          >
            <ChevronLeft size={24} />
          </button>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f0f13]/60 to-[#0f0f13] z-20" />
        <ImageWithFallback
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="px-6 -mt-20 relative z-30 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <span>{movie.genre}</span>
                <span>•</span>
                <span>{movie.duration}</span>
              </div>
            </div>
            <div className="bg-yellow-500/20 px-3 py-1 rounded-lg flex items-center text-yellow-500">
              <Star size={16} fill="currentColor" className="mr-1" />
              <span className="font-bold">{movie.rating}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
             <div className="bg-[#1a1a20] p-4 rounded-2xl border border-white/5">
                <div className="text-gray-400 text-xs mb-1">Language</div>
                <div className="font-semibold flex items-center">
                    <Globe size={14} className="mr-2 text-purple-400"/> {movie.language}
                </div>
             </div>
             <div className="bg-[#1a1a20] p-4 rounded-2xl border border-white/5">
                <div className="text-gray-400 text-xs mb-1">Duration</div>
                <div className="font-semibold flex items-center">
                    <Clock size={14} className="mr-2 text-purple-400"/> {movie.duration}
                </div>
             </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold mb-3">Synopsis</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              {movie.description}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold mb-4">Select Date</h3>
            <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2">
              {dates.map((date, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDate(index)}
                  className={`flex-none px-6 py-3 rounded-2xl border transition-all duration-300 ${
                    selectedDate === index
                      ? "bg-purple-600 border-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)]"
                      : "bg-[#1a1a20] border-white/5 text-gray-400"
                  }`}
                >
                  <span className="text-sm font-medium">{date}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold mb-4">Select Time</h3>
            <div className="flex flex-wrap gap-3">
              {times.map((time, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedTime(index)}
                  className={`px-5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300 ${
                    selectedTime === index
                      ? "bg-blue-500 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                      : "bg-[#1a1a20] border-white/5 text-gray-400"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0f0f13] via-[#0f0f13] to-transparent z-40">
        <button
          onClick={onBook}
          className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl font-bold text-lg shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] transition-all duration-300"
        >
          Select Seats
        </button>
      </div>
    </div>
  );
}

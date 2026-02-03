import { ChevronLeft } from "lucide-react";
import { Movie } from "../data";
import { useState } from "react";
import { motion } from "motion/react";

interface SeatSelectionProps {
  movie: Movie;
  onBack: () => void;
  onConfirm: (seats: string[], total: number) => void;
}

export function SeatSelection({ movie, onBack, onConfirm }: SeatSelectionProps) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  
  // A simple representation of seats. 
  // 0: aisle/empty, 1: available, 2: booked, 3: selected (handled by state)
  const rows = [
    { id: "A", seats: [1, 1, 1, 0, 0, 1, 1, 1] },
    { id: "B", seats: [1, 1, 1, 0, 0, 1, 1, 1] },
    { id: "C", seats: [1, 1, 1, 0, 0, 1, 1, 1] },
    { id: "D", seats: [1, 1, 2, 2, 2, 2, 1, 1] },
    { id: "E", seats: [1, 1, 1, 2, 2, 1, 1, 1] },
    { id: "F", seats: [1, 1, 1, 1, 1, 1, 1, 1] },
  ];

  const handleSeatClick = (rowId: string, index: number, status: number) => {
    if (status === 2 || status === 0) return;
    const seatId = `${rowId}${index + 1}`;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const totalPrice = selectedSeats.length * movie.price;

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-14 pb-4 flex items-center justify-between">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#1a1a20] flex items-center justify-center border border-white/10"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="text-center">
          <h2 className="font-bold text-lg">{movie.title}</h2>
          <p className="text-xs text-purple-400">Today, 8:00 PM</p>
        </div>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Screen */}
      <div className="flex-1 flex flex-col items-center justify-center relative px-6">
        <div className="w-full max-w-sm mx-auto mb-10 relative">
          <div className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full shadow-[0_0_20px_rgba(168,85,247,0.6)]" />
          <div className="h-16 w-full bg-gradient-to-b from-purple-500/10 to-transparent opacity-50 clip-trapezoid transform perspective-1000 rotate-x-12" style={{ clipPath: "polygon(0% 0%, 100% 0%, 85% 100%, 15% 100%)" }} />
          <p className="text-center text-xs text-gray-500 mt-4 tracking-widest">SCREEN THIS WAY</p>
        </div>

        {/* Seats Grid */}
        <div className="space-y-3 mb-12">
          {rows.map((row) => (
            <div key={row.id} className="flex items-center gap-3 justify-center">
              {row.seats.map((status, index) => {
                const seatId = `${row.id}${index + 1}`;
                const isSelected = selectedSeats.includes(seatId);
                const isBooked = status === 2;
                const isGap = status === 0;

                if (isGap) return <div key={seatId} className="w-8 h-8" />;

                return (
                  <motion.button
                    key={seatId}
                    whileTap={{ scale: 0.8 }}
                    onClick={() => handleSeatClick(row.id, index, status)}
                    className={`w-8 h-8 rounded-lg text-[10px] font-medium transition-all duration-300 ${
                      isSelected
                        ? "bg-purple-600 text-white shadow-[0_0_10px_rgba(147,51,234,0.5)]"
                        : isBooked
                        ? "bg-[#1a1a20] text-gray-600 cursor-not-allowed border border-white/5"
                        : "bg-[#2a2a35] text-gray-400 hover:bg-purple-900/40 border border-white/5"
                    }`}
                  >
                    {index + 1}
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-8 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#2a2a35] border border-white/5" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-3 h-3 rounded-full bg-purple-600" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#1a1a20] border border-white/5" />
            <span>Booked</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 bg-[#1a1a20] rounded-t-3xl border-t border-white/5">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-gray-400 text-sm mb-1">Total Price</p>
            <h3 className="text-2xl font-bold">${totalPrice.toFixed(2)}</h3>
          </div>
          <div className="text-right">
            <p className="text-gray-400 text-sm mb-1">Seats</p>
            <h3 className="text-lg font-semibold text-white">
                {selectedSeats.length > 0 ? selectedSeats.join(", ") : "-"}
            </h3>
          </div>
        </div>
        <button
          onClick={() => selectedSeats.length > 0 && onConfirm(selectedSeats, totalPrice)}
          disabled={selectedSeats.length === 0}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
            selectedSeats.length > 0
              ? "bg-gradient-to-r from-purple-600 to-blue-600 shadow-[0_0_20px_rgba(124,58,237,0.4)] text-white"
              : "bg-gray-800 text-gray-500 cursor-not-allowed"
          }`}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

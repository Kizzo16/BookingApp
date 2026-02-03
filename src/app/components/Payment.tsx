import { ChevronLeft, CreditCard, CheckCircle2 } from "lucide-react";
import { Movie } from "../data";
import { motion } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PaymentProps {
  movie: Movie;
  seats: string[];
  totalPrice: number;
  onBack: () => void;
  onSuccess: () => void;
}

export function Payment({ movie, seats, totalPrice, onBack, onSuccess }: PaymentProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(onSuccess, 2000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#0f0f13] flex flex-col items-center justify-center p-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mb-6"
        >
          <CheckCircle2 size={48} className="text-green-500" />
        </motion.div>
        <h2 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h2>
        <p className="text-gray-400">Your tickets for {movie.title} have been booked.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white flex flex-col">
       <div className="px-6 pt-14 pb-4 flex items-center">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#1a1a20] flex items-center justify-center border border-white/10"
        >
          <ChevronLeft size={24} />
        </button>
        <span className="ml-4 font-bold text-lg">Checkout</span>
      </div>

      <div className="px-6 mt-4 flex-1">
        {/* Ticket Preview */}
        <div className="bg-[#1a1a20] rounded-3xl p-4 flex gap-4 border border-white/5 mb-8">
            <div className="w-24 h-32 rounded-xl overflow-hidden flex-shrink-0">
                <ImageWithFallback src={movie.poster} alt={movie.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 py-1">
                <h3 className="font-bold text-lg mb-1">{movie.title}</h3>
                <p className="text-sm text-gray-400 mb-4">{movie.genre}</p>
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Seats</p>
                        <p className="font-medium text-purple-400">{seats.join(", ")}</p>
                    </div>
                     <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Time</p>
                        <p className="font-medium text-white">8:00 PM</p>
                    </div>
                </div>
            </div>
        </div>

        <h3 className="font-bold text-lg mb-4">Payment Method</h3>
        <div className="space-y-3 mb-8">
            <div className="bg-[#1a1a20] p-4 rounded-2xl border border-purple-500/50 flex items-center gap-4 relative overflow-hidden">
                 <div className="absolute inset-0 bg-purple-500/5 pointer-events-none" />
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <CreditCard size={20} className="text-purple-400" />
                 </div>
                 <div className="flex-1">
                    <p className="font-medium">MasterCard</p>
                    <p className="text-xs text-gray-400">**** **** **** 4589</p>
                 </div>
                 <div className="w-5 h-5 rounded-full border-2 border-purple-500 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                 </div>
            </div>
             <div className="bg-[#1a1a20] p-4 rounded-2xl border border-white/5 flex items-center gap-4 opacity-50">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <div className="font-bold text-xs">AP</div>
                 </div>
                 <div className="flex-1">
                    <p className="font-medium">Apple Pay</p>
                 </div>
                 <div className="w-5 h-5 rounded-full border-2 border-gray-600" />
            </div>
        </div>

        <div className="space-y-2 mb-8 text-sm">
            <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
            </div>
             <div className="flex justify-between text-gray-400">
                <span>Booking Fee</span>
                <span>$2.50</span>
            </div>
             <div className="flex justify-between font-bold text-lg pt-2 border-t border-white/10">
                <span>Total</span>
                <span>${(totalPrice + 2.50).toFixed(2)}</span>
            </div>
        </div>
      </div>

       <div className="p-6 bg-[#1a1a20] rounded-t-3xl border-t border-white/5">
        <button
          onClick={handlePay}
          disabled={isProcessing}
          className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl font-bold text-lg shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isProcessing ? (
             <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
             />
          ) : (
             "Pay Now"
          )}
        </button>
      </div>
    </div>
  );
}

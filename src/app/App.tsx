import { useState } from "react";
import { Home } from "./components/Home";
import { MovieDetails } from "./components/MovieDetails";
import { SeatSelection } from "./components/SeatSelection";
import { Payment } from "./components/Payment";
import { BottomNav } from "./components/BottomNav";
import { Movie } from "./data";
import { AnimatePresence, motion } from "motion/react";

type Screen = "home" | "details" | "seats" | "payment";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [activeTab, setActiveTab] = useState("home");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [bookingData, setBookingData] = useState<{ seats: string[]; total: number } | null>(null);

  const handleMovieSelect = (movie: Movie) => {
    setSelectedMovie(movie);
    setCurrentScreen("details");
  };

  const handleBook = () => {
    setCurrentScreen("seats");
  };

  const handleConfirmSeats = (seats: string[], total: number) => {
    setBookingData({ seats, total });
    setCurrentScreen("payment");
  };

  const handlePaymentSuccess = () => {
    setTimeout(() => {
      setCurrentScreen("home");
      setSelectedMovie(null);
      setBookingData(null);
      setActiveTab("home");
    }, 100);
  };

  const handleBack = () => {
    if (currentScreen === "payment") setCurrentScreen("seats");
    if (currentScreen === "seats") setCurrentScreen("details");
    if (currentScreen === "details") {
      setCurrentScreen("home");
      setSelectedMovie(null);
    }
  };

  const renderContent = () => {
    // If we are in a booking flow, show that flow regardless of the tab (or maybe we should hide nav?)
    // For simplicity, if screen is not home, we show the booking flow screens.
    if (currentScreen !== "home") {
        return (
            <AnimatePresence mode="wait">
                {currentScreen === "details" && selectedMovie && (
                <motion.div
                    key="details"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="absolute inset-0 z-20 bg-[#0f0f13]"
                >
                    <MovieDetails
                    movie={selectedMovie}
                    onBack={handleBack}
                    onBook={handleBook}
                    />
                </motion.div>
                )}

                {currentScreen === "seats" && selectedMovie && (
                <motion.div
                    key="seats"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="absolute inset-0 z-30 bg-[#0f0f13]"
                >
                    <SeatSelection
                    movie={selectedMovie}
                    onBack={handleBack}
                    onConfirm={handleConfirmSeats}
                    />
                </motion.div>
                )}

                {currentScreen === "payment" && selectedMovie && bookingData && (
                <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="absolute inset-0 z-40 bg-[#0f0f13]"
                >
                    <Payment
                    movie={selectedMovie}
                    seats={bookingData.seats}
                    totalPrice={bookingData.total}
                    onBack={handleBack}
                    onSuccess={handlePaymentSuccess}
                    />
                </motion.div>
                )}
            </AnimatePresence>
        );
    }

    // Main Tab Content
    return (
        <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full"
        >
            {activeTab === "home" && <Home onMovieSelect={handleMovieSelect} />}
            {activeTab === "movies" && (
                <div className="pt-20 px-6 text-center text-gray-500">
                    <h2 className="text-xl font-bold text-white mb-2">Movies</h2>
                    <p>Browse all movies here.</p>
                </div>
            )}
            {activeTab === "tickets" && (
                <div className="pt-20 px-6 text-center text-gray-500">
                    <h2 className="text-xl font-bold text-white mb-2">My Tickets</h2>
                    <p>Your booking history will appear here.</p>
                </div>
            )}
            {activeTab === "wishlist" && (
                <div className="pt-20 px-6 text-center text-gray-500">
                    <h2 className="text-xl font-bold text-white mb-2">Wishlist</h2>
                    <p>Movies you want to watch.</p>
                </div>
            )}
            {activeTab === "profile" && (
                <div className="pt-20 px-6 text-center text-gray-500">
                     <h2 className="text-xl font-bold text-white mb-2">Profile</h2>
                    <p>Manage your account settings.</p>
                </div>
            )}
        </motion.div>
    );
  };

  return (
    <div className="bg-[#0f0f13] min-h-screen text-white font-sans overflow-hidden relative">
      {renderContent()}

      {/* Show Bottom Nav only on main tabs, hide during booking flow */}
      {currentScreen === "home" && (
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
}

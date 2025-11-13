// src/pages/Booking.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { movieService } from "../api/services/movie.service";
import { bookingService } from "../api/services/booking.service";
import Navbar from "../components/common/Navbar";
import ShowtimePicker from "../components/ShowtimePicker.jsx";
import SeatSelection from "../components/SeatSelection.jsx";
import BookingSummary from "../components/BookingSummary.jsx";
import toast, { Toaster } from "react-hot-toast";

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [seatSelection, setSeatSelection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingInProgress, setBookingInProgress] = useState(false);

  useEffect(() => {
    fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      const response = await movieService.getMovieById(id);
      setMovie(response.data);
    } catch (error) {
      toast.error("Failed to fetch movie details");
      navigate("/movies");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmBooking = async () => {
    if (!selectedShowtime || !seatSelection) {
      toast.error("Please select showtime and seats");
      return;
    }

    setBookingInProgress(true);

    try {
      const bookingData = {
        session_id: selectedShowtime.id,
        seat_type: seatSelection.seat_type,
        quantity: seatSelection.quantity,
        seats_booked: `${seatSelection.seat_type.toUpperCase()}-${
          seatSelection.quantity
        }`,
      };

      const response = await bookingService.createBooking(bookingData);

      toast.success("Booking confirmed successfully!");
      navigate("/my-bookings");
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    } finally {
      setBookingInProgress(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Toaster position="top-right" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => navigate(`/movies/${id}`)}
            className="text-blue-600 hover:text-blue-700 flex items-center"
          >
            <svg
              className="w-5 h-5 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                clipRule="evenodd"
              />
            </svg>
            Back to Movie Details
          </button>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">Book Tickets</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <ShowtimePicker
                movieId={id}
                onSelectShowtime={setSelectedShowtime}
              />
            </div>

            {selectedShowtime && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <SeatSelection
                  showtime={selectedShowtime}
                  onSeatSelect={setSeatSelection}
                />
              </div>
            )}

            {selectedShowtime && seatSelection && (
              <div className="flex justify-end">
                <button
                  onClick={handleConfirmBooking}
                  disabled={bookingInProgress}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg text-lg font-semibold"
                >
                  {bookingInProgress ? "Processing..." : "Confirm Booking"}
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <BookingSummary
              movie={movie}
              showtime={selectedShowtime}
              seatSelection={seatSelection}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;

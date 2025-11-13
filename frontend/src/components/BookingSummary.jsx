// src/components/BookingSummary.jsx
const BookingSummary = ({ movie, showtime, seatSelection }) => {
  if (!movie || !showtime || !seatSelection) {
    return null;
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
      <h2 className="text-2xl font-bold mb-4">Booking Summary</h2>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-gray-700">Movie</h3>
          <p className="text-lg">{movie.name}</p>
          {movie.genre && (
            <p className="text-sm text-gray-600">{movie.genre}</p>
          )}
        </div>

        <div className="border-t pt-4">
          <h3 className="font-semibold text-gray-700">Date & Time</h3>
          <p className="text-sm">{formatDate(showtime.show_date)}</p>
          <p className="text-sm">{formatTime(showtime.show_time)}</p>
        </div>

        <div className="border-t pt-4">
          <h3 className="font-semibold text-gray-700">Theater</h3>
          <p className="text-sm">{showtime.theater_name || "Main Theater"}</p>
        </div>

        <div className="border-t pt-4">
          <h3 className="font-semibold text-gray-700">Seats</h3>
          <div className="flex justify-between text-sm">
            <span>Type:</span>
            <span className="capitalize">{seatSelection.seat_type}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Quantity:</span>
            <span>{seatSelection.quantity}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Price per seat:</span>
            <span>${seatSelection.price_per_seat}</span>
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold">Total</span>
            <span className="text-2xl font-bold text-blue-600">
              ${seatSelection.total_price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;

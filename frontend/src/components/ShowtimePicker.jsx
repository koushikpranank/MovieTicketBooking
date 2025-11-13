import { useState, useEffect } from "react";
import { showtimeService } from "../api/services/showtime.service";
import toast from "react-hot-toast";

const ShowtimePicker = ({ movieId, onSelectShowtime }) => {
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedShowtime, setSelectedShowtime] = useState(null);

  useEffect(() => {
    if (movieId) {
      console.log("Movie ID received:", movieId);
      fetchShowtimes();
    }
  }, [movieId]);

  const fetchShowtimes = async () => {
    setLoading(true);
    try {
      const response = await showtimeService.getShowtimesByMovie(movieId);
      console.log("Fetched showtimes:", response.data);
      setShowtimes(response.data);

      if (response.data.length > 0) {
        setSelectedDate(response.data[0].show_date);
        // Reset selected showtime on new fetch
        setSelectedShowtime(null);
        onSelectShowtime(null);
      } else {
        setSelectedDate("");
        setSelectedShowtime(null);
        onSelectShowtime(null);
      }
    } catch (error) {
      toast.error("Failed to fetch showtimes");
      setShowtimes([]);
      setSelectedDate("");
      setSelectedShowtime(null);
      onSelectShowtime(null);
    } finally {
      setLoading(false);
    }
  };

  const groupedShowtimes = showtimes.reduce((acc, showtime) => {
    const date = showtime.show_date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(showtime);
    return acc;
  }, {});

  const dates = Object.keys(groupedShowtimes).sort();

  const handleShowtimeSelect = (showtime) => {
    setSelectedShowtime(showtime);
    onSelectShowtime(showtime);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { weekday: "short", month: "short", day: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (loading) {
    return <div className="text-center py-8">Loading showtimes...</div>;
  }

  if (showtimes.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No showtimes available for this movie
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">Select Date</h3>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {dates.map((date) => (
            <button
              key={date}
              onClick={() => setSelectedDate(date)}
              className={`flex-shrink-0 px-4 py-3 rounded-lg border-2 transition-colors ${
                selectedDate === date
                  ? "border-blue-600 bg-blue-50 text-blue-600"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <div className="text-sm font-medium">{formatDate(date)}</div>
            </button>
          ))}
        </div>
      </div>

      {selectedDate && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Select Showtime</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {groupedShowtimes[selectedDate]?.map((showtime) => (
              <button
                key={showtime.id}
                onClick={() => handleShowtimeSelect(showtime)}
                disabled={showtime.available_seats === 0}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  selectedShowtime?.id === showtime.id
                    ? "border-blue-600 bg-blue-50 text-blue-600"
                    : showtime.available_seats === 0
                    ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <div className="font-semibold">
                  {formatTime(showtime.show_time)}
                </div>
                <div className="text-xs mt-1">
                  {showtime.theater_name || "Theater"}
                </div>
                <div className="text-xs mt-1">
                  {showtime.available_seats > 0
                    ? `${showtime.available_seats} seats`
                    : "Sold Out"}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowtimePicker;

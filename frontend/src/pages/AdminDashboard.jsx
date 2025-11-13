// src/pages/AdminDashboard.jsx
import { useState, useEffect } from "react";
import { movieService } from "../api/services/movie.service";
import { showtimeService } from "../api/services/showtime.service";
import { bookingService } from "../api/services/booking.service";
import Navbar from "../components/common/Navbar";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import Input from "../components/common/Input";
import toast, { Toaster } from "react-hot-toast";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("movies");
  const [movies, setMovies] = useState([]);
  const [showtimes, setShowtimes] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalType, setModalType] = useState("movie");

  const [movieForm, setMovieForm] = useState({
    name: "",
    description: "",
    category: "",
    genre: "",
    duration: "",
    release_date: "",
    image_url: "",
    price: "",
    quantity: "500",
    status: "active",
  });

  const [showtimeForm, setShowtimeForm] = useState({
    item_id: "",
    show_date: "",
    show_time: "",
    theater_name: "",
    seat_category: "",
    available_seats: "200",
    total_seats: "200",
    price_premium: "",
    price_standard: "",
  });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === "movies") {
        const response = await movieService.getAllMovies();
        setMovies(response.data.movies);
      } else if (activeTab === "showtimes") {
        const response = await showtimeService.getAllShowtimes();
        setShowtimes(response.data);
        const moviesResponse = await movieService.getAllMovies();
        setMovies(moviesResponse.data.movies);
      } else if (activeTab === "bookings") {
        const response = await bookingService.getAllBookings();
        setBookings(response.data);
      }
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleMovieSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await movieService.updateMovie(editingItem.id, movieForm);
        toast.success("Movie updated successfully!");
      } else {
        await movieService.createMovie(movieForm);
        toast.success("Movie created successfully!");
      }
      setIsModalOpen(false);
      resetMovieForm();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleShowtimeSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await showtimeService.updateShowtime(editingItem.id, showtimeForm);
        toast.success("Showtime updated successfully!");
      } else {
        await showtimeService.createShowtime(showtimeForm);
        toast.success("Showtime created successfully!");
      }
      setIsModalOpen(false);
      resetShowtimeForm();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleDeleteMovie = async (id) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) return;
    try {
      await movieService.deleteMovie(id);
      toast.success("Movie deleted successfully!");
      fetchData();
    } catch (error) {
      toast.error("Failed to delete movie");
    }
  };

  const handleDeleteShowtime = async (id) => {
    if (!window.confirm("Are you sure you want to delete this showtime?"))
      return;
    try {
      await showtimeService.deleteShowtime(id);
      toast.success("Showtime deleted successfully!");
      fetchData();
    } catch (error) {
      toast.error("Failed to delete showtime");
    }
  };

  const openMovieModal = (movie = null) => {
    setModalType("movie");
    setEditingItem(movie);
    if (movie) {
      setMovieForm({
        name: movie.name,
        description: movie.description || "",
        category: movie.category || "",
        genre: movie.genre || "",
        duration: movie.duration || "",
        release_date: movie.release_date || "",
        image_url: movie.image_url || "",
        price: movie.price || "",
        quantity: movie.quantity || "500",
        status: movie.status,
      });
    }
    setIsModalOpen(true);
  };

  const openShowtimeModal = (showtime = null) => {
    setModalType("showtime");
    setEditingItem(showtime);
    if (showtime) {
      setShowtimeForm({
        item_id: showtime.item_id,
        show_date: showtime.show_date,
        show_time: showtime.show_time,
        theater_name: showtime.theater_name || "",
        seat_category: showtime.seat_category || "",
        available_seats: showtime.available_seats,
        total_seats: showtime.total_seats,
        price_premium: showtime.price_premium || "",
        price_standard: showtime.price_standard || "",
      });
    }
    setIsModalOpen(true);
  };

  const resetMovieForm = () => {
    setMovieForm({
      name: "",
      description: "",
      category: "",
      genre: "",
      duration: "",
      release_date: "",
      image_url: "",
      price: "",
      quantity: "500",
      status: "active",
    });
    setEditingItem(null);
  };

  const resetShowtimeForm = () => {
    setShowtimeForm({
      item_id: "",
      show_date: "",
      show_time: "",
      theater_name: "",
      seat_category: "",
      available_seats: "200",
      total_seats: "200",
      price_premium: "",
      price_standard: "",
    });
    setEditingItem(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Toaster position="top-right" />

      <div className="w-full px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">
              Manage movies, showtimes, and bookings
            </p>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-gray-200 overflow-x-auto">
            <nav className="flex space-x-2 sm:space-x-8 -mb-px">
              {["movies", "showtimes", "bookings"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 sm:px-4 py-3 whitespace-nowrap border-b-2 font-medium text-sm sm:text-base transition-colors ${
                    activeTab === tab
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </nav>
          </div>

          {/* Movies Tab */}
          {activeTab === "movies" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <h2 className="text-lg sm:text-xl font-semibold">
                  Manage Movies
                </h2>
                <Button
                  onClick={() => openMovieModal()}
                  className="w-full sm:w-auto"
                >
                  + Add New Movie
                </Button>
              </div>

              {/* Responsive Table */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Name
                        </th>
                        <th className="hidden sm:table-cell px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Genre
                        </th>
                        <th className="hidden md:table-cell px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Duration
                        </th>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Price
                        </th>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Status
                        </th>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {movies.length === 0 ? (
                        <tr>
                          <td
                            colSpan="6"
                            className="px-4 sm:px-6 py-8 text-center text-gray-500"
                          >
                            No movies found
                          </td>
                        </tr>
                      ) : (
                        movies.map((movie) => (
                          <tr
                            key={movie.id}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-4 sm:px-6 py-4">
                              <div className="text-sm font-medium text-gray-900 truncate">
                                {movie.name}
                              </div>
                            </td>
                            <td className="hidden sm:table-cell px-4 sm:px-6 py-4 text-sm text-gray-600">
                              {movie.genre || "—"}
                            </td>
                            <td className="hidden md:table-cell px-4 sm:px-6 py-4 text-sm text-gray-600">
                              {movie.duration ? `${movie.duration} min` : "—"}
                            </td>
                            <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900">
                              ${parseFloat(movie.price || 0).toFixed(2)}
                            </td>
                            <td className="px-4 sm:px-6 py-4">
                              <span
                                className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                                  movie.status === "active"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                {movie.status}
                              </span>
                            </td>
                            <td className="px-4 sm:px-6 py-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => openMovieModal(movie)}
                                  className="text-blue-600 hover:text-blue-900 font-medium text-sm"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteMovie(movie.id)}
                                  className="text-red-600 hover:text-red-900 font-medium text-sm"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Showtimes Tab */}
          {activeTab === "showtimes" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <h2 className="text-lg sm:text-xl font-semibold">
                  Manage Showtimes
                </h2>
                <Button
                  onClick={() => openShowtimeModal()}
                  className="w-full sm:w-auto"
                >
                  + Add New Showtime
                </Button>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Movie
                        </th>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Date
                        </th>
                        <th className="hidden sm:table-cell px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Time
                        </th>
                        <th className="hidden md:table-cell px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Theater
                        </th>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Seats
                        </th>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {showtimes.length === 0 ? (
                        <tr>
                          <td
                            colSpan="6"
                            className="px-4 sm:px-6 py-8 text-center text-gray-500"
                          >
                            No showtimes found
                          </td>
                        </tr>
                      ) : (
                        showtimes.map((showtime) => (
                          <tr
                            key={showtime.id}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-4 sm:px-6 py-4">
                              <div className="text-sm font-medium text-gray-900 truncate">
                                {showtime.movie?.name || "—"}
                              </div>
                            </td>
                            <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">
                              {showtime.show_date}
                            </td>
                            <td className="hidden sm:table-cell px-4 sm:px-6 py-4 text-sm text-gray-600">
                              {showtime.show_time}
                            </td>
                            <td className="hidden md:table-cell px-4 sm:px-6 py-4 text-sm text-gray-600">
                              {showtime.theater_name || "—"}
                            </td>
                            <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900">
                              {showtime.available_seats}/{showtime.total_seats}
                            </td>
                            <td className="px-4 sm:px-6 py-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => openShowtimeModal(showtime)}
                                  className="text-blue-600 hover:text-blue-900 font-medium text-sm"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() =>
                                    handleDeleteShowtime(showtime.id)
                                  }
                                  className="text-red-600 hover:text-red-900 font-medium text-sm"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === "bookings" && (
            <div className="space-y-6">
              <h2 className="text-lg sm:text-xl font-semibold">All Bookings</h2>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Booking #
                        </th>
                        <th className="hidden sm:table-cell px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          User
                        </th>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Movie
                        </th>
                        <th className="hidden md:table-cell px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Date
                        </th>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Total
                        </th>
                        <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {bookings.length === 0 ? (
                        <tr>
                          <td
                            colSpan="6"
                            className="px-4 sm:px-6 py-8 text-center text-gray-500"
                          >
                            No bookings found
                          </td>
                        </tr>
                      ) : (
                        bookings.map((booking) => (
                          <tr
                            key={booking.id}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-4 sm:px-6 py-4">
                              <div className="text-sm font-mono font-medium text-gray-900">
                                {booking.booking_number}
                              </div>
                            </td>
                            <td className="hidden sm:table-cell px-4 sm:px-6 py-4 text-sm text-gray-600">
                              {booking.user?.username || "—"}
                            </td>
                            <td className="px-4 sm:px-6 py-4 text-sm text-gray-900 truncate">
                              {booking.showtime?.movie?.name || "—"}
                            </td>
                            <td className="hidden md:table-cell px-4 sm:px-6 py-4 text-sm text-gray-600">
                              {booking.showtime?.show_date}
                            </td>
                            <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900">
                              ${parseFloat(booking.price || 0).toFixed(2)}
                            </td>
                            <td className="px-4 sm:px-6 py-4">
                              <span
                                className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                                  booking.status === "confirmed"
                                    ? "bg-green-100 text-green-800"
                                    : booking.status === "cancelled"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                {booking.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Movie Modal */}
      <Modal
        isOpen={isModalOpen && modalType === "movie"}
        onClose={() => {
          setIsModalOpen(false);
          resetMovieForm();
        }}
        title={editingItem ? "Edit Movie" : "Add New Movie"}
      >
        <form
          onSubmit={handleMovieSubmit}
          className="space-y-4 max-h-[70vh] overflow-y-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Movie Name"
              name="name"
              value={movieForm.name}
              onChange={(e) =>
                setMovieForm({ ...movieForm, name: e.target.value })
              }
              required
              placeholder="Enter movie name"
            />

            <Input
              label="Genre"
              name="genre"
              value={movieForm.genre}
              onChange={(e) =>
                setMovieForm({ ...movieForm, genre: e.target.value })
              }
              placeholder="e.g., Action, Comedy"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Description
            </label>
            <textarea
              value={movieForm.description}
              onChange={(e) =>
                setMovieForm({ ...movieForm, description: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
              rows="3"
              placeholder="Enter movie description"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Duration (minutes)"
              name="duration"
              type="number"
              value={movieForm.duration}
              onChange={(e) =>
                setMovieForm({ ...movieForm, duration: e.target.value })
              }
              placeholder="e.g., 120"
            />

            <Input
              label="Release Date"
              name="release_date"
              type="date"
              value={movieForm.release_date}
              onChange={(e) =>
                setMovieForm({ ...movieForm, release_date: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Price ($)"
              name="price"
              type="number"
              step="0.01"
              value={movieForm.price}
              onChange={(e) =>
                setMovieForm({ ...movieForm, price: e.target.value })
              }
              placeholder="0.00"
            />

            <Input
              label="Quantity"
              name="quantity"
              type="number"
              value={movieForm.quantity}
              onChange={(e) =>
                setMovieForm({ ...movieForm, quantity: e.target.value })
              }
              placeholder="500"
            />
          </div>

          <Input
            label="Image URL"
            name="image_url"
            value={movieForm.image_url}
            onChange={(e) =>
              setMovieForm({ ...movieForm, image_url: e.target.value })
            }
            placeholder="https://..."
          />

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Status
            </label>
            <select
              value={movieForm.status}
              onChange={(e) =>
                setMovieForm({ ...movieForm, status: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
            >
              {editingItem ? "Update Movie" : "Create Movie"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                resetMovieForm();
              }}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* Showtime Modal */}
      <Modal
        isOpen={isModalOpen && modalType === "showtime"}
        onClose={() => {
          setIsModalOpen(false);
          resetShowtimeForm();
        }}
        title={editingItem ? "Edit Showtime" : "Add New Showtime"}
      >
        <form
          onSubmit={handleShowtimeSubmit}
          className="space-y-4 max-h-[70vh] overflow-y-auto"
        >
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Select Movie
            </label>
            <select
              value={showtimeForm.item_id}
              onChange={(e) =>
                setShowtimeForm({ ...showtimeForm, item_id: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              required
            >
              <option value="">-- Select a Movie --</option>
              {movies
                .filter((m) => m.status === "active")
                .map((movie) => (
                  <option key={movie.id} value={movie.id}>
                    {movie.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Show Date"
              name="show_date"
              type="date"
              value={showtimeForm.show_date}
              onChange={(e) =>
                setShowtimeForm({ ...showtimeForm, show_date: e.target.value })
              }
              required
            />

            <Input
              label="Show Time"
              name="show_time"
              type="time"
              value={showtimeForm.show_time}
              onChange={(e) =>
                setShowtimeForm({ ...showtimeForm, show_time: e.target.value })
              }
              required
            />
          </div>

          <Input
            label="Theater Name"
            name="theater_name"
            value={showtimeForm.theater_name}
            onChange={(e) =>
              setShowtimeForm({ ...showtimeForm, theater_name: e.target.value })
            }
            placeholder="e.g., Screen 1, Screen 2"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Total Seats"
              name="total_seats"
              type="number"
              value={showtimeForm.total_seats}
              onChange={(e) =>
                setShowtimeForm({
                  ...showtimeForm,
                  total_seats: e.target.value,
                  available_seats: e.target.value,
                })
              }
              placeholder="200"
            />

            <Input
              label="Available Seats"
              name="available_seats"
              type="number"
              value={showtimeForm.available_seats}
              onChange={(e) =>
                setShowtimeForm({
                  ...showtimeForm,
                  available_seats: e.target.value,
                })
              }
              disabled
              placeholder="Auto-set"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Standard Price ($)"
              name="price_standard"
              type="number"
              step="0.01"
              value={showtimeForm.price_standard}
              onChange={(e) =>
                setShowtimeForm({
                  ...showtimeForm,
                  price_standard: e.target.value,
                })
              }
              placeholder="10.00"
            />

            <Input
              label="Premium Price ($)"
              name="price_premium"
              type="number"
              step="0.01"
              value={showtimeForm.price_premium}
              onChange={(e) =>
                setShowtimeForm({
                  ...showtimeForm,
                  price_premium: e.target.value,
                })
              }
              placeholder="15.00"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
            >
              {editingItem ? "Update Showtime" : "Create Showtime"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                resetShowtimeForm();
              }}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminDashboard;

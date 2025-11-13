// src/pages/Statistics.jsx
import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { movieService } from "../api/services/movie.service";
import { bookingService } from "../api/services/booking.service";
import { showtimeService } from "../api/services/showtime.service";
import Navbar from "../components/common/Navbar";
import StatsCard from "../components/StatsCard";
import toast from "react-hot-toast";

const Statistics = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalBookings: 0,
    totalRevenue: 0,
    totalShowtimes: 0,
    bookingsByStatus: [],
    revenueByGenre: [],
    bookingsTrend: [],
    topMovies: [],
  });

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    setLoading(true);
    try {
      const [moviesRes, bookingsRes, showtimesRes] = await Promise.all([
        movieService.getAllMovies(),
        bookingService.getAllBookings(),
        showtimeService.getAllShowtimes(),
      ]);

      const movies = moviesRes.data.movies || [];
      const bookings = bookingsRes.data || [];
      const showtimes = showtimesRes.data || [];

      // Calculate total stats
      const totalRevenue = bookings.reduce(
        (sum, b) => sum + parseFloat(b.price || 0),
        0
      );

      // Bookings by status
      const statusCounts = bookings.reduce((acc, booking) => {
        const status = booking.status;
        const existing = acc.find((s) => s.name === status);
        if (existing) {
          existing.value += 1;
        } else {
          acc.push({
            name: status.charAt(0).toUpperCase() + status.slice(1),
            value: 1,
          });
        }
        return acc;
      }, []);

      // Revenue by genre
      const revenueByGenre = movies.reduce((acc, movie) => {
        const genre = movie.genre || "Other";
        const movieBookings = bookings.filter(
          (b) => b.showtime?.movie?.id === movie.id
        );
        const revenue = movieBookings.reduce(
          (sum, b) => sum + parseFloat(b.price || 0),
          0
        );

        const existing = acc.find((g) => g.name === genre);
        if (existing) {
          existing.value += revenue;
        } else {
          acc.push({ name: genre, value: revenue });
        }
        return acc;
      }, []);

      // Bookings trend (last 7 days - simulated)
      const bookingsTrend = generateBookingsTrend(bookings);

      // Top movies
      const topMovies = movies
        .map((movie) => {
          const movieBookings = bookings.filter(
            (b) => b.showtime?.movie?.id === movie.id
          );
          return {
            name: movie.name,
            bookings: movieBookings.length,
            revenue: movieBookings.reduce(
              (sum, b) => sum + parseFloat(b.price || 0),
              0
            ),
          };
        })
        .sort((a, b) => b.bookings - a.bookings)
        .slice(0, 5);

      setStats({
        totalMovies: movies.length,
        totalBookings: bookings.length,
        totalRevenue,
        totalShowtimes: showtimes.length,
        bookingsByStatus: statusCounts,
        revenueByGenre,
        bookingsTrend,
        topMovies,
      });
    } catch (error) {
      console.error("Statistics fetch error:", error);
      toast.error("Failed to fetch statistics");
    } finally {
      setLoading(false);
    }
  };

  const generateBookingsTrend = (bookings) => {
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T");

      const dayBookings = bookings.filter(
        (b) => b.created_at?.split("T") === dateStr
      ).length;

      last7Days.push({
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        bookings: dayBookings,
      });
    }
    return last7Days;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const COLORS = [
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#ec4899",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="w-full px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Analytics & Statistics
            </h1>
            <p className="text-gray-600">Track your movie booking system performance</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              icon="🎬"
              title="Total Movies"
              value={stats.totalMovies}
              change="12"
              changeType="increase"
            />
            <StatsCard
              icon="🎫"
              title="Total Bookings"
              value={stats.totalBookings}
              change="23"
              changeType="increase"
            />
            <StatsCard
              icon="💰"
              title="Total Revenue"
              value={`$${stats.totalRevenue.toFixed(2)}`}
              change="18"
              changeType="increase"
            />
            <StatsCard
              icon="⏰"
              title="Total Showtimes"
              value={stats.totalShowtimes}
              change="5"
              changeType="increase"
            />
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Bookings Trend */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Bookings Trend (Last 7 Days)
              </h2>
              {stats.bookingsTrend.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={stats.bookingsTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="bookings"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ fill: "#3b82f6", r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-72 flex items-center justify-center text-gray-500">
                  No data available
                </div>
              )}
            </div>

            {/* Bookings by Status */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Bookings by Status
              </h2>
              {stats.bookingsByStatus.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={stats.bookingsByStatus}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {stats.bookingsByStatus.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-72 flex items-center justify-center text-gray-500">
                  No bookings yet
                </div>
              )}
            </div>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Revenue by Genre */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Revenue by Genre
              </h2>
              {stats.revenueByGenre.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={stats.revenueByGenre}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="name"
                      stroke="#9ca3af"
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-72 flex items-center justify-center text-gray-500">
                  No genre data available
                </div>
              )}
            </div>

            {/* Top Movies */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Top 5 Movies
              </h2>
              {stats.topMovies.length > 0 ? (
                <div className="space-y-4">
                  {stats.topMovies.map((movie, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-bold text-sm">
                            {index + 1}
                          </span>
                          <p className="font-medium text-gray-900 truncate">
                            {movie.name}
                          </p>
                        </div>
                        <div className="flex gap-4 text-sm text-gray-600 ml-11">
                          <span>📊 {movie.bookings} bookings</span>
                          <span>💰 ${movie.revenue.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-72 flex items-center justify-center text-gray-500">
                  No movies available
                </div>
              )}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Quick Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-600 font-medium">Average Booking Value</p>
                <p className="text-2xl font-bold text-blue-900 mt-2">
                  ${
                    stats.totalBookings > 0
                      ? (stats.totalRevenue / stats.totalBookings).toFixed(2)
                      : "0.00"
                  }
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-600 font-medium">Total Bookings</p>
                <p className="text-2xl font-bold text-green-900 mt-2">
                  {stats.totalBookings}
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <p className="text-sm text-purple-600 font-medium">Movies Available</p>
                <p className="text-2xl font-bold text-purple-900 mt-2">
                  {stats.totalMovies}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;

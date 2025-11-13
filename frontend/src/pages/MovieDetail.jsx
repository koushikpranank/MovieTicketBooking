// src/pages/MovieDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movieService } from '../api/services/movie.service';
import Navbar from '../components/common/Navbar';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      const response = await movieService.getMovieById(id);
      setMovie(response.data);
    } catch (error) {
      toast.error('Failed to fetch movie details');
      navigate('/movies');
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = () => {
    if (!isAuthenticated) {
      toast.error('Please login to book tickets');
      navigate('/login', { state: { from: `/movies/${id}` } });
      return;
    }
    navigate(`/booking/${id}`);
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

  if (!movie) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3">
              {movie.image_url ? (
                <img 
                  src={movie.image_url} 
                  alt={movie.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-96 bg-gray-200 flex items-center justify-center">
                  <svg className="w-32 h-32 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                  </svg>
                </div>
              )}
            </div>
            
            <div className="md:w-2/3 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">{movie.name}</h1>
                  {movie.genre && (
                    <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded">
                      {movie.genre}
                    </span>
                  )}
                </div>
                {movie.status === 'active' && (
                  <span className="bg-green-500 text-white text-sm px-3 py-1 rounded">
                    Now Showing
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-6 mb-6 text-gray-600">
                {movie.duration && (
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
                    </svg>
                    {movie.duration} minutes
                  </div>
                )}
                {movie.release_date && (
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" />
                    </svg>
                    {new Date(movie.release_date).toLocaleDateString()}
                  </div>
                )}
              </div>

              {movie.description && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">Overview</h2>
                  <p className="text-gray-700 leading-relaxed">{movie.description}</p>
                </div>
              )}

              {movie.category && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">Category</h2>
                  <p className="text-gray-700">{movie.category}</p>
                </div>
              )}

              <div className="flex items-center justify-between mt-8 pt-6 border-t">
                <div>
                  <span className="text-gray-600">Starting from</span>
                  <div className="text-3xl font-bold text-blue-600">
                    ${movie.price}
                  </div>
                </div>
                <button
                  onClick={handleBookNow}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold"
                >
                  Book Tickets
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;

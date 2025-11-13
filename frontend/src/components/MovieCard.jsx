// src/components/MovieCard.jsx
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movies/${movie.id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-transform hover:scale-105 hover:shadow-xl"
    >
      <div className="relative h-64 bg-gray-200">
        {movie.image_url ? (
          <img 
            src={movie.image_url} 
            alt={movie.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
            </svg>
          </div>
        )}
        
        {movie.status === 'active' && (
          <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
            Now Showing
          </span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
          {movie.name}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
            </svg>
            {movie.duration ? `${movie.duration} min` : 'N/A'}
          </span>
          
          {movie.genre && (
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              {movie.genre}
            </span>
          )}
        </div>
        
        {movie.description && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {movie.description}
          </p>
        )}
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-blue-600">
            ${movie.price || '0.00'}
          </span>
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/movies/${movie.id}`);
            }}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;

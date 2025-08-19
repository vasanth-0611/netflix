import React, { useState } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';

const MovieCard = ({ movie, onPlayTrailer, onAddToList }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative group cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Movie Poster */}
      <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      {/* Hover Card */}
      {isHovered && (
        <div className="absolute top-0 left-0 w-full bg-gray-900 rounded-lg shadow-2xl border border-gray-700 p-4 transform transition-all duration-300 hover:scale-110">
          {/* Movie Image */}
          <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden mb-3">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onPlayTrailer(movie)}
                className="bg-white hover:bg-gray-200 text-black p-2 rounded-full transition-colors duration-200"
              >
                <Play className="w-4 h-4 fill-current" />
              </button>
              
              <button
                onClick={() => onAddToList(movie)}
                className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-full border border-gray-600 transition-colors duration-200"
              >
                <Plus className="w-4 h-4" />
              </button>
              
              <button className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-full border border-gray-600 transition-colors duration-200">
                <ThumbsUp className="w-4 h-4" />
              </button>
            </div>
            
            <button className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-full border border-gray-600 transition-colors duration-200">
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Movie Info */}
          <div className="space-y-2">
            <h3 className="text-white font-semibold text-sm leading-tight">
              {movie.title}
            </h3>
            
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-green-500 font-semibold">98% Match</span>
              <span className="bg-gray-700 px-1 py-0.5 rounded text-xs text-white">
                {movie.rating}
              </span>
              <span className="text-gray-400">{movie.year}</span>
            </div>
            
            <div className="flex items-center space-x-1 text-xs text-gray-400">
              <span>{movie.genre}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
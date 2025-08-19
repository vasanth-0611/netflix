import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Dialog, DialogContent } from './ui/dialog';

const TrailerModal = ({ isOpen, onClose, movie }) => {
  const [videoId, setVideoId] = useState('');

  useEffect(() => {
    if (movie?.trailerUrl) {
      // Extract YouTube video ID from URL
      const extractVideoId = (url) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
      };
      
      const id = extractVideoId(movie.trailerUrl);
      setVideoId(id || 'b9EkMc79ZSU'); // fallback to Stranger Things trailer
    }
  }, [movie]);

  if (!isOpen || !movie) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full h-[80vh] bg-black border-gray-800 p-0 overflow-hidden">
        {/* Header */}
        <div className="relative z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black to-transparent">
          <h2 className="text-white text-xl font-semibold">{movie.title}</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative flex-1">
          {videoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&showinfo=0&rel=0`}
              title={movie.title}
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-gray-900">
              <div className="text-center text-white">
                <div className="text-6xl mb-4">🎬</div>
                <p>Trailer not available</p>
              </div>
            </div>
          )}
        </div>

        {/* Movie Info */}
        <div className="p-6 bg-gray-900">
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-green-500 font-semibold">98% Match</span>
            <span className="bg-gray-700 px-2 py-1 rounded text-xs text-white">
              {movie.rating}
            </span>
            <span className="text-gray-400">{movie.year}</span>
            <span className="text-gray-400">{movie.genre}</span>
          </div>
          
          <p className="text-gray-300 leading-relaxed">
            {movie.description}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TrailerModal;
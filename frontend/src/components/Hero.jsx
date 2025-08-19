import React, { useState } from 'react';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/button';

const Hero = ({ content, onPlayTrailer }) => {
  const [isMuted, setIsMuted] = useState(true);

  if (!content) return null;

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${content.backdrop})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-4 lg:px-16">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            {content.title}
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl">
            {content.description}
          </p>

          <div className="flex items-center space-x-3 text-sm text-gray-300">
            <span className="bg-gray-700 px-2 py-1 rounded text-xs font-semibold">
              {content.rating}
            </span>
            <span>{content.year}</span>
            <span>{content.genre}</span>
          </div>

          <div className="flex items-center space-x-4">
            <Button
              onClick={() => onPlayTrailer(content)}
              className="bg-white hover:bg-gray-200 text-black font-semibold px-8 py-3 rounded flex items-center space-x-2 transition-colors duration-200"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Play</span>
            </Button>

            <Button
              variant="secondary"
              className="bg-gray-600/70 hover:bg-gray-600 text-white font-semibold px-8 py-3 rounded flex items-center space-x-2 border border-gray-500 transition-colors duration-200"
            >
              <Info className="w-5 h-5" />
              <span>More Info</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Mute Control */}
      <div className="absolute bottom-24 right-4 lg:right-16 z-20">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="bg-black/50 hover:bg-black/70 text-white p-2 rounded-full border border-gray-600 transition-colors duration-200"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};

export default Hero;
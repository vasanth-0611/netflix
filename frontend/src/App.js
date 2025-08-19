import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import TrailerModal from './components/TrailerModal';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';
import { useToast } from './hooks/use-toast';
import { 
  mockCategories, 
  featuredContent, 
  mockProfiles,
  mockMovies 
} from './components/MockData';

const NetflixHome = () => {
  const [currentProfile, setCurrentProfile] = useState(mockProfiles[0]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [filteredMovies, setFilteredMovies] = useState(mockMovies);
  const [myList, setMyList] = useState([]);
  const { toast } = useToast();

  const handleSearch = (query) => {
    if (!query.trim()) {
      setFilteredMovies(mockMovies);
      return;
    }
    
    const filtered = mockMovies.filter(movie =>
      movie.title.toLowerCase().includes(query.toLowerCase()) ||
      movie.description.toLowerCase().includes(query.toLowerCase()) ||
      movie.genre.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredMovies(filtered);
  };

  const handlePlayTrailer = (movie) => {
    setSelectedMovie(movie);
    setIsTrailerOpen(true);
  };

  const handleAddToList = (movie) => {
    if (myList.some(item => item.id === movie.id)) {
      setMyList(myList.filter(item => item.id !== movie.id));
      toast({
        title: "Removed from My List",
        description: `${movie.title} has been removed from your list.`,
      });
    } else {
      setMyList([...myList, movie]);
      toast({
        title: "Added to My List",
        description: `${movie.title} has been added to your list.`,
      });
    }
  };

  const getFilteredCategories = () => {
    if (filteredMovies.length === mockMovies.length) {
      return mockCategories;
    }
    
    return [{
      id: 'search-results',
      title: 'Search Results',
      movies: filteredMovies
    }];
  };

  return (
    <div className="bg-black min-h-screen">
      <Header 
        onSearch={handleSearch}
        currentProfile={currentProfile}
        onProfileChange={setCurrentProfile}
      />
      
      {/* Hero Section */}
      <Hero 
        content={featuredContent}
        onPlayTrailer={handlePlayTrailer}
      />
      
      {/* Movie Rows */}
      <div className="relative z-10 -mt-32">
        {getFilteredCategories().map((category) => (
          <MovieRow
            key={category.id}
            title={category.title}
            movies={category.movies}
            onPlayTrailer={handlePlayTrailer}
            onAddToList={handleAddToList}
          />
        ))}
        
        {/* My List Row */}
        {myList.length > 0 && (
          <MovieRow
            title="My List"
            movies={myList}
            onPlayTrailer={handlePlayTrailer}
            onAddToList={handleAddToList}
          />
        )}
      </div>
      
      <Footer />
      
      {/* Trailer Modal */}
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        movie={selectedMovie}
      />
      
      <Toaster />
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NetflixHome />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
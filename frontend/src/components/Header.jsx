import React, { useState } from 'react';
import { Search, Bell, User, ChevronDown } from 'lucide-react';
import { mockProfiles } from './MockData';

const Header = ({ onSearch, currentProfile, onProfileChange }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [showProfiles, setShowProfiles] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const navItems = ['Home', 'TV Shows', 'Movies', 'New & Popular', 'My List', 'Browse by Languages'];

  return (
    <header className="fixed top-0 w-full z-50 bg-gradient-to-b from-black via-black/80 to-transparent">
      <div className="flex items-center justify-between px-4 py-4 lg:px-16">
        {/* Logo and Navigation */}
        <div className="flex items-center space-x-8">
          <div className="text-red-600 text-2xl font-bold">NETFLIX</div>
          
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button 
                key={item}
                className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            {showSearch ? (
              <div className="flex items-center bg-black/70 border border-white/20 rounded">
                <Search className="w-5 h-5 text-white ml-3" />
                <input
                  type="text"
                  placeholder="Search titles, people, genres"
                  value={searchQuery}
                  onChange={handleSearch}
                  onBlur={() => {
                    setTimeout(() => setShowSearch(false), 200);
                  }}
                  className="bg-transparent text-white placeholder-gray-400 px-3 py-2 w-64 outline-none"
                  autoFocus
                />
              </div>
            ) : (
              <button
                onClick={() => setShowSearch(true)}
                className="text-white hover:text-gray-300 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <button className="text-white hover:text-gray-300 transition-colors">
            <Bell className="w-5 h-5" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowProfiles(!showProfiles)}
              className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors"
            >
              <img 
                src={currentProfile.avatar} 
                alt={currentProfile.name}
                className="w-8 h-8 rounded"
              />
              <ChevronDown className="w-4 h-4" />
            </button>

            {showProfiles && (
              <div className="absolute right-0 mt-2 w-48 bg-black/90 border border-gray-700 rounded shadow-lg">
                <div className="py-2">
                  {mockProfiles.map((profile) => (
                    <button
                      key={profile.id}
                      onClick={() => {
                        onProfileChange(profile);
                        setShowProfiles(false);
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-gray-800 transition-colors"
                    >
                      <img 
                        src={profile.avatar} 
                        alt={profile.name}
                        className="w-6 h-6 rounded"
                      />
                      <span className="text-white text-sm">{profile.name}</span>
                    </button>
                  ))}
                </div>
                <div className="border-t border-gray-700 py-2">
                  <button className="w-full text-left px-4 py-2 text-white hover:bg-gray-800 transition-colors text-sm">
                    Account
                  </button>
                  <button className="w-full text-left px-4 py-2 text-white hover:bg-gray-800 transition-colors text-sm">
                    Help Centre
                  </button>
                  <button className="w-full text-left px-4 py-2 text-white hover:bg-gray-800 transition-colors text-sm">
                    Sign out of Netflix
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
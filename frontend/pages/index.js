import { useState, useEffect } from 'react';
import OptimizedNavbar from '../components/OptimizedNavbar';
import SearchBar from '../components/SearchBar';
import SearchResults from '../components/SearchResults';
import TrendingSection from '../components/TrendingSection';
import IndianMusicSection from '../components/IndianMusicSection';
import FavoritesSection from '../components/FavoritesSection';
import AudioPlayer from '../components/AudioPlayer';
import FooterSection from '../components/footer';

export default function Home() {
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);

  const handleSearch = async (query, filters = {}) => {
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({ q: query, ...filters });
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/search/all?${params}`);
      
      if (!response.ok) {
        throw new Error('Search failed');
      }
      
      const data = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults({ error: 'Search failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const playTrack = (track) => {
    setCurrentTrack(track);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Optimized Navbar with shadcn/ui */}
      <OptimizedNavbar />

      {/* Main Content */}
      <div className="pt-16">
        <div className="container mx-auto px-4 py-8">
          {/* Hero Section */}
          <header className="text-center mb-12 pt-8">
            <div className="hero-content space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-gray-800 via-purple-600 to-violet-600 bg-clip-text text-transparent">
                  Discover Music
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Search, play, and save your favorite tracks
              </p>
              <p className="text-muted-foreground">
                Powered by Deezer API • Millions of songs at your fingertips
              </p>
            </div>
          </header>

          {/* Navigation Tabs */}
          <nav className="flex justify-center mb-8">
            <div className="flex space-x-1 bg-card rounded-xl p-1 shadow-lg border">
              <button
                onClick={() => setShowFavorites(false)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  !showFavorites
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                🔍 Search & Discover
              </button>
              <button
                onClick={() => setShowFavorites(true)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  showFavorites
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                ❤️ My Favorites
              </button>
            </div>
          </nav>

          {!showFavorites ? (
            <>
              {/* Search Section */}
              <SearchBar onSearch={handleSearch} loading={loading} />

              {/* Results or Trending */}
              {searchResults ? (
                <SearchResults 
                  results={searchResults} 
                  onPlayTrack={playTrack}
                  loading={loading}
                />
              ) : (
                <>
                  <TrendingSection onPlayTrack={playTrack} />
                  <IndianMusicSection onPlayTrack={playTrack} />
                </>
              )}
            </>
          ) : (
            <FavoritesSection onPlayTrack={playTrack} />
          )}

          {/* Audio Player */}
          {currentTrack && (
            <AudioPlayer
              track={currentTrack}
              onClose={() => setCurrentTrack(null)}
            />
          )}
        </div>
      </div>

      {/* Footer Section */}
      <FooterSection />

      {/* Custom Styles for animations */}
      <style jsx>{`
        .hero-content {
          animation: fadeInUp 0.8s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

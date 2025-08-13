import { useState, useEffect } from 'react';
import TrackCard from './TrackCard';

export default function FavoritesSection({ onPlayTrack }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
    
    // Listen for localStorage changes
    const handleStorageChange = () => {
      loadFavorites();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom events when favorites are updated
    window.addEventListener('favoritesUpdated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('favoritesUpdated', handleStorageChange);
    };
  }, []);

  const loadFavorites = () => {
    try {
      const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      setFavorites(savedFavorites);
    } catch (error) {
      console.error('Error loading favorites:', error);
      setFavorites([]);
    }
  };

  const clearAllFavorites = () => {
    if (window.confirm('Are you sure you want to clear all favorites?')) {
      localStorage.setItem('favorites', '[]');
      setFavorites([]);
      // Dispatch custom event to update other components
      window.dispatchEvent(new CustomEvent('favoritesUpdated'));
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">❤️ Your Favorites</h2>
        {favorites.length > 0 && (
          <button
            onClick={clearAllFavorites}
            className="px-4 py-2 text-red-600 hover:text-red-700 border border-red-200 hover:border-red-300 rounded-lg transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {favorites.length > 0 ? (
        <>
          <div className="mb-4 text-gray-600">
            {favorites.length} track{favorites.length !== 1 ? 's' : ''} saved
          </div>
          
          <div className="space-y-4">
            {favorites.map((track) => (
              <TrackCard
                key={track.id}
                track={track}
                onPlay={() => onPlayTrack(track)}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <div className="mb-4">
            <svg className="w-16 h-16 text-gray-300 mx-auto" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No favorites yet
          </h3>
          
          <p className="text-gray-600 mb-6">
            Start adding songs to your favorites by clicking the heart icon on any track
          </p>
          
          <div className="bg-gray-50 rounded-lg p-6 max-w-md mx-auto">
            <h4 className="font-medium text-gray-900 mb-2">How to add favorites:</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Search for a song you like</li>
              <li>2. Click the ❤️ heart icon on the track</li>
              <li>3. Your favorites will appear here</li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}

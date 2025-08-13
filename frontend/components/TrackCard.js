import { useState } from 'react';

export default function TrackCard({ track, onPlay }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (isFavorite) {
      // Remove from favorites
      const newFavorites = favorites.filter(fav => fav.id !== track.id);
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      setIsFavorite(false);
    } else {
      // Add to favorites
      const newFavorites = [...favorites, track];
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      setIsFavorite(true);
    }
  };

  // Handle image error with multiple fallbacks
  const handleImageError = () => {
    setImageError(true);
  };

  // Get the best available image with fallbacks
  const getImageUrl = () => {
    if (imageError) {
      // Create a colorful placeholder based on track title
      const colors = ['6366f1', '8b5cf6', 'f59e0b', 'ef4444', '10b981', '3b82f6'];
      const colorIndex = track.title.length % colors.length;
      const color = colors[colorIndex];
      const initials = track.title.substring(0, 2).toUpperCase();
      return `https://via.placeholder.com/300x300/${color}/white?text=${encodeURIComponent(initials)}`;
    }

    return track.cover || 
           track.album?.cover || 
           track.album?.cover_medium ||
           track.album?.cover_small ||
           `https://via.placeholder.com/300x300/6366f1/white?text=${encodeURIComponent(track.title.substring(0, 2))}`;
  };

  // Check if track is in favorites on component mount
  useState(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favorites.some(fav => fav.id === track.id));
  }, [track.id]);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all duration-200 hover:border-blue-200">
      <div className="flex items-center space-x-4">
        {/* Album Cover with Error Handling */}
        <div className="relative">
          <img
            src={getImageUrl()}
            alt={track.title}
            className="w-16 h-16 rounded-lg object-cover shadow-sm"
            onError={handleImageError}
            loading="lazy"
          />
          {/* Language Badge for Indian Music */}
          {track.language && track.language !== 'English' && (
            <div className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs px-1 py-0.5 rounded-full text-[10px] font-bold">
              {track.language.substring(0, 2)}
            </div>
          )}
        </div>

        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">
            {track.title}
            {track.explicit && (
              <span className="ml-2 px-1 py-0.5 text-xs bg-red-100 text-red-600 rounded">
                E
              </span>
            )}
          </h3>
          <p className="text-gray-600 truncate">{track.artist?.name || track.artist}</p>
          <p className="text-sm text-gray-500 truncate">{track.album?.title || track.album}</p>
          {/* Show genre for variety */}
          {track.genre && track.genre !== 'Music' && (
            <p className="text-xs text-blue-600 truncate">{track.genre}</p>
          )}
        </div>

        {/* Duration */}
        <div className="text-sm text-gray-500">
          {formatDuration(track.duration)}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* Favorite Button */}
          <button
            onClick={toggleFavorite}
            className={`p-2 rounded-full transition-colors ${
              isFavorite
                ? 'text-red-500 hover:text-red-600'
                : 'text-gray-400 hover:text-red-500'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Play Button */}
          {track.preview && (
            <button
              onClick={onPlay}
              className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
              title="Play preview"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

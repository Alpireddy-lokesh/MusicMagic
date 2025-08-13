export default function ArtistCard({ artist }) {
  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="text-center">
        {/* Artist Picture */}
        <img
          src={artist.picture || '/placeholder-artist.jpg'}
          alt={artist.name}
          className="w-24 h-24 rounded-full mx-auto mb-3 object-cover"
        />

        {/* Artist Info */}
        <h3 className="font-semibold text-gray-900 mb-2 truncate">
          {artist.name}
        </h3>

        <div className="space-y-1 text-sm text-gray-600">
          {artist.nb_fan && (
            <div className="flex items-center justify-center space-x-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <span>{formatNumber(artist.nb_fan)} fans</span>
            </div>
          )}

          {artist.nb_album && (
            <div className="flex items-center justify-center space-x-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
              </svg>
              <span>{artist.nb_album} albums</span>
            </div>
          )}
        </div>

        {/* Position if available (for trending) */}
        {artist.position && (
          <div className="mt-2">
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
              #{artist.position}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

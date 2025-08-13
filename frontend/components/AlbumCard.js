export default function AlbumCard({ album }) {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.getFullYear();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="text-center">
        {/* Album Cover */}
        <img
          src={album.cover || '/placeholder-album.jpg'}
          alt={album.title}
          className="w-full aspect-square rounded-lg mx-auto mb-3 object-cover"
        />

        {/* Album Info */}
        <h3 className="font-semibold text-gray-900 mb-1 truncate">
          {album.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-2 truncate">
          {album.artist?.name}
        </p>

        <div className="space-y-1 text-xs text-gray-500">
          {album.release_date && (
            <div>{formatDate(album.release_date)}</div>
          )}
          
          {album.nb_tracks && (
            <div>{album.nb_tracks} tracks</div>
          )}
        </div>

        {/* Position if available (for trending) */}
        {album.position && (
          <div className="mt-2">
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
              #{album.position}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

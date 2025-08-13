import { useState } from 'react';
import TrackCard from './TrackCard';
import ArtistCard from './ArtistCard';
import AlbumCard from './AlbumCard';

export default function SearchResults({ results, onPlayTrack, loading }) {
  const [activeTab, setActiveTab] = useState('tracks');

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (results?.error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-lg">{results.error}</div>
      </div>
    );
  }

  if (!results) return null;

  const tabs = [
    { key: 'tracks', label: 'Tracks', count: results.tracks?.data?.length || 0 },
    { key: 'artists', label: 'Artists', count: results.artists?.data?.length || 0 },
    { key: 'albums', label: 'Albums', count: results.albums?.data?.length || 0 }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Results Content */}
      <div className="space-y-4">
        {activeTab === 'tracks' && (
          <div className="grid gap-4">
            {results.tracks?.data?.length > 0 ? (
              results.tracks.data.map((track) => (
                <TrackCard
                  key={track.id}
                  track={track}
                  onPlay={() => onPlayTrack(track)}
                />
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                No tracks found
              </div>
            )}
          </div>
        )}

        {activeTab === 'artists' && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.artists?.data?.length > 0 ? (
              results.artists.data.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))
            ) : (
              <div className="col-span-full text-center py-8 text-gray-500">
                No artists found
              </div>
            )}
          </div>
        )}

        {activeTab === 'albums' && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.albums?.data?.length > 0 ? (
              results.albums.data.map((album) => (
                <AlbumCard key={album.id} album={album} />
              ))
            ) : (
              <div className="col-span-full text-center py-8 text-gray-500">
                No albums found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

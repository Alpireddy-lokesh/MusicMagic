import { useState, useEffect } from 'react';
import TrackCard from './TrackCard';

export default function IndianMusicSection({ onPlayTrack }) {
  const [indianTracks, setIndianTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIndianMusic();
  }, []);

  const fetchIndianMusic = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/indian/trending?limit=10`
      );
      
      if (response.ok) {
        const data = await response.json();
        setIndianTracks(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching Indian music:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">🇮🇳 Bollywood & Indian Hits</h2>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-12">
      <div className="flex items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">🇮🇳 Bollywood & Indian Hits</h2>
        <div className="ml-4 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm rounded-full">
          Trending
        </div>
      </div>
      
      {indianTracks.length > 0 ? (
        <div className="space-y-4">
          {indianTracks.map((track, index) => (
            <div key={track.id} className="relative group">
              {/* Indian Flag Indicator */}
              <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 z-10">
                <span className="bg-gradient-to-r from-orange-500 via-white to-green-500 text-orange-900 px-2 py-1 rounded-full text-sm font-bold border">
                  {index + 1}
                </span>
              </div>
              
              <div className="transform transition-transform group-hover:scale-[1.02]">
                <TrackCard
                  track={track}
                  onPlay={() => onPlayTrack(track)}
                />
              </div>
              
              {/* Language badge */}
              {track.language && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-black/20 backdrop-blur-sm text-white px-2 py-1 rounded text-xs">
                    {track.language}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">
            Unable to load Indian music. Please try again later.
          </div>
        </div>
      )}

      {/* Indian Music Info */}
      <div className="mt-12 text-center">
        <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-2">🎵 Discover Indian Music</h3>
          <p className="text-orange-100 mb-4">
            From Bollywood hits to regional classics - explore the rich musical heritage of India
          </p>
          <div className="text-sm text-orange-200">
            Hindi • Tamil • Telugu • Punjabi • Malayalam • Bengali
          </div>
        </div>
      </div>
    </div>
  );
}

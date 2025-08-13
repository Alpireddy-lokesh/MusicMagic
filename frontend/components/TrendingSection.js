import { useState, useEffect } from 'react';
import TrackCard from './TrackCard';

export default function TrendingSection({ onPlayTrack }) {
  const [trendingTracks, setTrendingTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrendingTracks();
  }, []);

  const fetchTrendingTracks = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/trending/tracks?limit=10`
      );
      
      if (response.ok) {
        const data = await response.json();
        setTrendingTracks(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching trending tracks:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">🔥 Trending Now</h2>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">🔥 Trending Now</h2>
      
      {trendingTracks.length > 0 ? (
        <div className="space-y-4">
          {trendingTracks.map((track, index) => (
            <div key={track.id} className="relative">
              {/* Trending Position */}
              <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 z-10">
                <span className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-sm font-bold">
                  {index + 1}
                </span>
              </div>
              
              <TrackCard
                track={track}
                onPlay={() => onPlayTrack(track)}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">
            Unable to load trending tracks. Please try again later.
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="mt-12 text-center">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-2">Discover Your Next Favorite Song</h3>
          <p className="text-blue-100 mb-4">
            Search through millions of tracks and discover new music
          </p>
          <div className="text-sm text-blue-200">
            Use the search bar above to find songs, artists, or albums
          </div>
        </div>
      </div>
    </div>
  );
}

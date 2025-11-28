/**
 * Home Page - Trending tracks, recommended playlists, popular artists
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTrendingTracks, getRecommendedPlaylists, getPopularArtists } from '../services/audiusApi';
import Card from '../components/ui/Card';
import TrackItem from '../components/ui/TrackItem';
import usePlayerStore from '../store/playerStore';

export default function Home() {
  const [trendingTracks, setTrendingTracks] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { setQueue, togglePlayPause } = usePlayerStore();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [tracksData, playlistsData, artistsData] = await Promise.all([
        getTrendingTracks(),
        getRecommendedPlaylists(),
        getPopularArtists(),
      ]);
      setTrendingTracks(tracksData.tracks || []);
      setPlaylists(playlistsData.playlists || []);
      setArtists(artistsData.artists || []);
    } catch (error) {
      console.error('Error loading home data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayTrack = (track, index) => {
    setQueue(trendingTracks, index);
    togglePlayPause();
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <p className="text-dark-text">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-8">Good evening</h1>

      {/* Quick Access Playlists */}
      {playlists.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Made for you</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {playlists.slice(0, 5).map((playlist) => (
              <Card
                key={playlist.id}
                onClick={() => navigate(`/playlist/${playlist.id}`)}
                className="p-4"
              >
                {playlist.image && (
                  <img
                    src={playlist.image}
                    alt={playlist.name}
                    className="w-full aspect-square object-cover rounded-lg mb-3"
                  />
                )}
                <h3 className="font-semibold text-white truncate mb-1">{playlist.name}</h3>
                <p className="text-sm text-dark-text line-clamp-2">{playlist.description}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Trending Tracks */}
      {trendingTracks.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Trending Now</h2>
            <button
              onClick={() => {
                setQueue(trendingTracks, 0);
                togglePlayPause();
              }}
              className="text-sm text-dark-text hover:text-white"
            >
              Play all
            </button>
          </div>
          <div className="space-y-1">
            {trendingTracks.slice(0, 10).map((track, index) => (
              <TrackItem
                key={track.id}
                track={track}
                index={index}
                onPlay={handlePlayTrack}
              />
            ))}
          </div>
        </section>
      )}

      {/* Popular Artists */}
      {artists.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Popular Artists</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {artists.map((artist) => (
              <Card
                key={artist.id}
                onClick={() => navigate(`/artist/${artist.id}`)}
                className="p-4 text-center"
              >
                {artist.image && (
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full aspect-square object-cover rounded-full mb-3"
                  />
                )}
                <h3 className="font-semibold text-white truncate">{artist.name}</h3>
                {artist.followers && (
                  <p className="text-sm text-dark-text mt-1">
                    {Math.floor(artist.followers / 1000000)}M followers
                  </p>
                )}
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


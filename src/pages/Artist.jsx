/**
 * Artist Page - Shows artist details, top tracks, and albums
 */

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import { getArtist } from '../services/audiusApi';
import Card from '../components/ui/Card';
import TrackItem from '../components/ui/TrackItem';
import usePlayerStore from '../store/playerStore';

export default function Artist() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [artist, setArtist] = useState(null);
  const [loading, setLoading] = useState(true);
  const { setQueue, togglePlayPause } = usePlayerStore();

  useEffect(() => {
    loadArtist();
  }, [id]);

  const loadArtist = async () => {
    try {
      setLoading(true);
      const data = await getArtist(id);
      setArtist(data);
    } catch (error) {
      console.error('Error loading artist:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayTopTracks = () => {
    if (artist?.topTracks?.length > 0) {
      setQueue(artist.topTracks, 0);
      togglePlayPause();
    }
  };

  const handlePlayTrack = (track, index) => {
    setQueue(artist.topTracks, index);
    togglePlayPause();
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <p className="text-dark-text">Loading...</p>
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="p-8">
        <p className="text-dark-text">Artist not found</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-end gap-6 mb-8">
        {artist.image && (
          <img
            src={artist.image}
            alt={artist.name}
            className="w-60 h-60 object-cover rounded-full shadow-2xl"
          />
        )}
        <div className="flex-1">
          <p className="text-sm text-white uppercase mb-2">Artist</p>
          <h1 className="text-5xl font-bold text-white mb-4">{artist.name}</h1>
          {artist.followers && (
            <p className="text-dark-text">
              {Math.floor(artist.followers / 1000000)}M followers
            </p>
          )}
        </div>
      </div>

      {/* Play Top Tracks Button */}
      {artist.topTracks && artist.topTracks.length > 0 && (
        <div className="mb-8">
          <button
            onClick={handlePlayTopTracks}
            className="px-8 py-3 bg-primary text-white rounded-full font-semibold hover:scale-105 transition-transform flex items-center gap-2"
          >
            <Play className="w-6 h-6" fill="currentColor" />
            Play
          </button>
        </div>
      )}

      {/* Top Tracks */}
      {artist.topTracks && artist.topTracks.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Popular</h2>
          <div className="space-y-1">
            {artist.topTracks.slice(0, 5).map((track, index) => (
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

      {/* Albums */}
      {artist.albums && artist.albums.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Albums</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {artist.albums.map((album) => (
              <Card
                key={album.id}
                onClick={() => navigate(`/album/${album.id}`)}
                className="p-4"
              >
                {album.image && (
                  <img
                    src={album.image}
                    alt={album.name}
                    className="w-full aspect-square object-cover rounded-lg mb-3"
                  />
                )}
                <h3 className="font-semibold text-white truncate mb-1">{album.name}</h3>
                {album.releaseDate && (
                  <p className="text-sm text-dark-text">{new Date(album.releaseDate).getFullYear()}</p>
                )}
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


/**
 * Album Page - Shows album tracks and metadata
 */

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Play, Pause } from 'lucide-react';
import { getAlbum } from '../services/audiusApi';
import TrackItem from '../components/ui/TrackItem';
import usePlayerStore from '../store/playerStore';

export default function Album() {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const { currentTrack, isPlaying, setQueue, togglePlayPause } = usePlayerStore();

  useEffect(() => {
    loadAlbum();
  }, [id]);

  const loadAlbum = async () => {
    try {
      setLoading(true);
      const data = await getAlbum(id);
      setAlbum(data);
    } catch (error) {
      console.error('Error loading album:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayAll = () => {
    if (album?.tracks?.length > 0) {
      setQueue(album.tracks, 0);
      togglePlayPause();
    }
  };

  const handlePlayTrack = (track, index) => {
    setQueue(album.tracks, index);
    togglePlayPause();
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <p className="text-dark-text">Loading...</p>
      </div>
    );
  }

  if (!album) {
    return (
      <div className="p-8">
        <p className="text-dark-text">Album not found</p>
      </div>
    );
  }

  const isPlayingAlbum = album.tracks?.some(t => t.id === currentTrack?.id) && isPlaying;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-end gap-6 mb-8">
        {album.image && (
          <img
            src={album.image}
            alt={album.name}
            className="w-60 h-60 object-cover rounded-lg shadow-2xl"
          />
        )}
        <div className="flex-1">
          <p className="text-sm text-white uppercase mb-2">Album</p>
          <h1 className="text-5xl font-bold text-white mb-4">{album.name}</h1>
          <div className="flex items-center gap-2 text-sm text-dark-text mb-2">
            {album.artist && <span>{album.artist}</span>}
            {album.releaseDate && (
              <>
                <span>•</span>
                <span>{new Date(album.releaseDate).getFullYear()}</span>
              </>
            )}
            {album.tracks && (
              <>
                <span>•</span>
                <span>{album.tracks.length} songs</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Play Button */}
      <div className="mb-8">
        <button
          onClick={handlePlayAll}
          className="px-8 py-3 bg-primary text-white rounded-full font-semibold hover:scale-105 transition-transform flex items-center gap-2"
        >
          {isPlayingAlbum ? (
            <>
              <Pause className="w-6 h-6" fill="currentColor" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-6 h-6" fill="currentColor" />
              Play
            </>
          )}
        </button>
      </div>

      {/* Tracks List */}
      {album.tracks && album.tracks.length > 0 ? (
        <div className="space-y-1">
          {album.tracks.map((track, index) => (
            <TrackItem
              key={track.id}
              track={track}
              index={index}
              onPlay={handlePlayTrack}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-dark-text">This album is empty</p>
        </div>
      )}
    </div>
  );
}


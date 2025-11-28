/**
 * Playlist Page - Shows playlist tracks
 */

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Play, Pause } from 'lucide-react';
import { getPlaylist } from '../services/audiusApi';
import TrackItem from '../components/ui/TrackItem';
import usePlayerStore from '../store/playerStore';

export default function Playlist() {
  const { id } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);
  const { currentTrack, isPlaying, setQueue, togglePlayPause } = usePlayerStore();

  useEffect(() => {
    loadPlaylist();
  }, [id]);

  const loadPlaylist = async () => {
    try {
      setLoading(true);
      const data = await getPlaylist(id);
      setPlaylist(data);
    } catch (error) {
      console.error('Error loading playlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayAll = () => {
    if (playlist?.tracks?.length > 0) {
      setQueue(playlist.tracks, 0);
      togglePlayPause();
    }
  };

  const handlePlayTrack = (track, index) => {
    setQueue(playlist.tracks, index);
    togglePlayPause();
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <p className="text-dark-text">Loading...</p>
      </div>
    );
  }

  if (!playlist) {
    return (
      <div className="p-8">
        <p className="text-dark-text">Playlist not found</p>
      </div>
    );
  }

  const isPlayingPlaylist = playlist.tracks?.some(t => t.id === currentTrack?.id) && isPlaying;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-end gap-6 mb-8">
        {playlist.image && (
          <img
            src={playlist.image}
            alt={playlist.name}
            className="w-60 h-60 object-cover rounded-lg shadow-2xl"
          />
        )}
        <div className="flex-1">
          <p className="text-sm text-white uppercase mb-2">Playlist</p>
          <h1 className="text-5xl font-bold text-white mb-4">{playlist.name}</h1>
          {playlist.description && (
            <p className="text-dark-text mb-4">{playlist.description}</p>
          )}
          <div className="flex items-center gap-2 text-sm text-dark-text">
            <span>Music Player</span>
            <span>•</span>
            <span>{playlist.tracks?.length || 0} songs</span>
          </div>
        </div>
      </div>

      {/* Play Button */}
      <div className="mb-8">
        <button
          onClick={handlePlayAll}
          className="px-8 py-3 bg-primary text-white rounded-full font-semibold hover:scale-105 transition-transform flex items-center gap-2"
        >
          {isPlayingPlaylist ? (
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
      {playlist.tracks && playlist.tracks.length > 0 ? (
        <div className="space-y-1">
          {playlist.tracks.map((track, index) => (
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
          <p className="text-dark-text">This playlist is empty</p>
        </div>
      )}
    </div>
  );
}


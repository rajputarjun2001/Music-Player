/**
 * Liked Songs Page - Shows user's liked songs from IndexedDB/localStorage
 */

import { useEffect, useState } from 'react';
import { Play, Pause, Heart } from 'lucide-react';
import { getLikedSongs } from '../services/audiusApi';
import TrackItem from '../components/ui/TrackItem';
import usePlayerStore from '../store/playerStore';

export default function LikedSongs() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentTrack, isPlaying, setQueue, togglePlayPause } = usePlayerStore();

  useEffect(() => {
    loadLikedSongs();
  }, []);

  const loadLikedSongs = async () => {
    try {
      setLoading(true);
      const data = await getLikedSongs();
      setTracks(data.tracks || []);
    } catch (error) {
      console.error('Error loading liked songs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayAll = () => {
    if (tracks.length > 0) {
      setQueue(tracks, 0);
      togglePlayPause();
    }
  };

  const handlePlayTrack = (track, index) => {
    setQueue(tracks, index);
    togglePlayPause();
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <p className="text-dark-text">Loading...</p>
      </div>
    );
  }

  const isPlayingLiked = tracks.some(t => t.id === currentTrack?.id) && isPlaying;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-end gap-6 mb-8">
        <div className="w-60 h-60 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center shadow-2xl">
          <Heart className="w-24 h-24 text-white" fill="currentColor" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-white uppercase mb-2">Playlist</p>
          <h1 className="text-5xl font-bold text-white mb-4">Liked Songs</h1>
          <div className="flex items-center gap-2 text-sm text-dark-text">
            <span>Music Player</span>
            <span>•</span>
            <span>{tracks.length} songs</span>
          </div>
        </div>
      </div>

      {/* Play Button */}
      <div className="mb-8">
        <button
          onClick={handlePlayAll}
          className="px-8 py-3 bg-primary text-white rounded-full font-semibold hover:scale-105 transition-transform flex items-center gap-2"
        >
          {isPlayingLiked ? (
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
      {tracks.length > 0 ? (
        <div className="space-y-1">
          {tracks.map((track, index) => (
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
          <Heart className="w-16 h-16 text-dark-text mx-auto mb-4" />
          <p className="text-dark-text mb-2">Songs you like will appear here</p>
          <p className="text-sm text-dark-text">Save songs by tapping the heart icon</p>
        </div>
      )}
    </div>
  );
}


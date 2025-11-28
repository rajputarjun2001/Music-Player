/**
 * Track Item component for displaying tracks in lists
 */

import { Play, Pause, Heart } from 'lucide-react';
import { useState } from 'react';
import usePlayerStore from '../../store/playerStore';
import { toggleLikeSong, isSongLiked } from '../../services/audiusApi';

export default function TrackItem({ track, index, showAlbum = true, onPlay }) {
  const [isLiked, setIsLiked] = useState(isSongLiked(track.id));
  const { currentTrack, isPlaying, setQueue, setCurrentIndex, togglePlayPause } = usePlayerStore();
  const isCurrentTrack = currentTrack?.id === track.id;

  const handlePlay = () => {
    if (onPlay) {
      onPlay(track, index);
    } else {
      // Default: play this track
      setQueue([track], 0);
      togglePlayPause();
    }
  };

  const handleLike = async (e) => {
    e.stopPropagation();
    const result = await toggleLikeSong(track.id);
    setIsLiked(result.liked);
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className={`flex items-center gap-4 p-2 rounded hover:bg-dark-tertiary group transition-colors ${
        isCurrentTrack ? 'bg-dark-tertiary' : ''
      }`}
    >
      <div className="w-10 flex items-center justify-center">
        <button
          onClick={handlePlay}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {isCurrentTrack && isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white" fill="white" />
          )}
        </button>
        {!isCurrentTrack && (
          <span className="group-hover:hidden text-dark-text text-sm">{index + 1}</span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3">
          {track.image && (
            <img
              src={track.image}
              alt={track.title}
              className="w-10 h-10 rounded object-cover"
            />
          )}
          <div className="flex-1 min-w-0">
            <p className={`text-sm truncate ${isCurrentTrack ? 'text-primary' : 'text-white'}`}>
              {track.title}
            </p>
            <p className="text-xs text-dark-text truncate">{track.artist}</p>
          </div>
        </div>
      </div>

      {showAlbum && (
        <div className="flex-1 min-w-0 hidden md:block">
          <p className="text-sm text-dark-text truncate">{track.album}</p>
        </div>
      )}

      <div className="flex items-center gap-4">
        <button
          onClick={handleLike}
          className={`opacity-0 group-hover:opacity-100 transition-opacity ${
            isLiked ? 'opacity-100 text-primary' : 'text-dark-text'
          }`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        </button>
        <span className="text-sm text-dark-text w-12 text-right">
          {formatDuration(track.duration)}
        </span>
      </div>
    </div>
  );
}


/**
 * Full Player View Component - Large player with album art and lyrics
 */

import { X, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, VolumeX, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import usePlayerStore from '../../store/playerStore';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { toggleLikeSong, isSongLiked } from '../../services/audiusApi';
import Scrubber from '../ui/Scrubber';

export default function FullPlayer() {
  const {
    currentTrack,
    isPlaying,
    shuffle,
    repeat,
    volume,
    isMuted,
    showFullPlayer,
    toggleShuffle,
    toggleRepeat,
    toggleMute,
    setVolume,
    toggleFullPlayer,
  } = usePlayerStore();

  const { togglePlayPause, skipNext, skipPrevious, seek, formatTime, currentTime, duration } = useAudioPlayer();
  const [isLiked, setIsLiked] = useState(false);
  const [lyrics, setLyrics] = useState(null);

  useEffect(() => {
    if (currentTrack) {
      setIsLiked(isSongLiked(currentTrack.id));
      // Fetch lyrics if available (placeholder for now)
      setLyrics(null);
    }
  }, [currentTrack]);

  const handleLike = async () => {
    if (!currentTrack) return;
    const result = await toggleLikeSong(currentTrack.id);
    setIsLiked(result.liked);
  };

  if (!showFullPlayer || !currentTrack) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-dark-secondary to-dark z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6">
        <button
          onClick={toggleFullPlayer}
          className="p-2 text-dark-text hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-white font-semibold">Now Playing</h2>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-32">
        {/* Album Art */}
        <div className="mb-8 w-full max-w-md">
          {currentTrack.image && (
            <img
              src={currentTrack.image}
              alt={currentTrack.title}
              className="w-full aspect-square object-cover rounded-lg shadow-2xl"
            />
          )}
        </div>

        {/* Track Info */}
        <div className="text-center mb-8 w-full max-w-md">
          <h3 className="text-2xl font-bold text-white mb-2">{currentTrack.title}</h3>
          <p className="text-lg text-dark-text">{currentTrack.artist}</p>
        </div>

        {/* Lyrics Section (Placeholder) */}
        {lyrics ? (
          <div className="w-full max-w-2xl mb-8">
            <div className="bg-dark-tertiary rounded-lg p-6 max-h-64 overflow-y-auto">
              <pre className="text-dark-text whitespace-pre-wrap text-center">{lyrics}</pre>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-2xl mb-8">
            <div className="bg-dark-tertiary rounded-lg p-6">
              <p className="text-dark-text text-center">Lyrics not available</p>
            </div>
          </div>
        )}

        {/* Scrubber */}
        <div className="w-full max-w-2xl mb-4">
          <Scrubber currentTime={currentTime} duration={duration} onSeek={seek} />
          <div className="flex justify-between text-xs text-dark-text mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 w-full max-w-2xl">
          <button
            onClick={toggleShuffle}
            className={`p-2 hover:text-white transition-colors ${
              shuffle ? 'text-primary' : 'text-dark-text'
            }`}
          >
            <Shuffle className="w-5 h-5" />
          </button>
          <button
            onClick={skipPrevious}
            className="p-2 text-dark-text hover:text-white transition-colors"
          >
            <SkipBack className="w-6 h-6" />
          </button>
          <button
            onClick={togglePlayPause}
            className="p-4 bg-white text-dark rounded-full hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" fill="currentColor" />
            ) : (
              <Play className="w-6 h-6 ml-1" fill="currentColor" />
            )}
          </button>
          <button
            onClick={skipNext}
            className="p-2 text-dark-text hover:text-white transition-colors"
          >
            <SkipForward className="w-6 h-6" />
          </button>
          <button
            onClick={toggleRepeat}
            className={`p-2 hover:text-white transition-colors ${
              repeat !== 'off' ? 'text-primary' : 'text-dark-text'
            }`}
          >
            {repeat === 'one' ? (
              <Repeat className="w-5 h-5" />
            ) : (
              <Repeat className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Like Button */}
        <div className="mt-6">
          <button
            onClick={handleLike}
            className={`p-2 transition-colors ${
              isLiked ? 'text-primary' : 'text-dark-text hover:text-white'
            }`}
          >
            <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-3 mt-6 w-full max-w-md">
          <button
            onClick={toggleMute}
            className="p-2 text-dark-text hover:text-white transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="flex-1 h-1 bg-dark-tertiary rounded-lg appearance-none cursor-pointer accent-primary"
            style={{
              background: `linear-gradient(to right, #1DB954 0%, #1DB954 ${isMuted ? 0 : volume}%, #282828 ${isMuted ? 0 : volume}%, #282828 100%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}


/**
 * Mini Player Component - Bottom bar player (Spotify style)
 */

import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import usePlayerStore from '../../store/playerStore';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import Scrubber from '../ui/Scrubber';

export default function MiniPlayer() {
  const {
    currentTrack,
    isPlaying,
    shuffle,
    repeat,
    volume,
    isMuted,
    toggleShuffle,
    toggleRepeat,
    toggleMute,
    setVolume,
    toggleFullPlayer,
  } = usePlayerStore();

  const { togglePlayPause, skipNext, skipPrevious, seek, formatTime, currentTime, duration } = useAudioPlayer();

  if (!currentTrack) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-dark-secondary border-t border-dark-tertiary z-50">
      <div className="flex items-center h-full px-4 gap-4">
        {/* Track Info */}
        <div className="flex items-center gap-3 flex-1 min-w-[180px]">
          {currentTrack.image && (
            <img
              src={currentTrack.image}
              alt={currentTrack.title}
              className="w-14 h-14 rounded object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white truncate">{currentTrack.title}</p>
            <p className="text-xs text-dark-text truncate">{currentTrack.artist}</p>
          </div>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center flex-1 max-w-[722px]">
          <div className="flex items-center justify-center gap-2 mb-2">
            <button
              onClick={toggleShuffle}
              className={`p-2 hover:text-white transition-colors ${
                shuffle ? 'text-primary' : 'text-dark-text'
              }`}
            >
              <Shuffle className="w-4 h-4" />
            </button>
            <button
              onClick={skipPrevious}
              className="p-2 text-dark-text hover:text-white transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={togglePlayPause}
              className="p-2 bg-white text-dark rounded-full hover:scale-105 transition-transform"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" fill="currentColor" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
              )}
            </button>
            <button
              onClick={skipNext}
              className="p-2 text-dark-text hover:text-white transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
            <button
              onClick={toggleRepeat}
              className={`p-2 hover:text-white transition-colors ${
                repeat !== 'off' ? 'text-primary' : 'text-dark-text'
              }`}
            >
              {repeat === 'one' ? (
                <Repeat className="w-4 h-4" />
              ) : (
                <Repeat className="w-4 h-4" />
              )}
            </button>
          </div>
          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-dark-text w-10 text-right">
              {formatTime(currentTime)}
            </span>
            <Scrubber currentTime={currentTime} duration={duration} onSeek={seek} className="flex-1" />
            <span className="text-xs text-dark-text w-10">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-2 flex-1 justify-end min-w-[180px]">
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
            className="w-24 h-1 bg-dark-tertiary rounded-lg appearance-none cursor-pointer accent-primary"
            style={{
              background: `linear-gradient(to right, #1DB954 0%, #1DB954 ${isMuted ? 0 : volume}%, #282828 ${isMuted ? 0 : volume}%, #282828 100%)`,
            }}
          />
          <button
            onClick={toggleFullPlayer}
            className="p-2 text-dark-text hover:text-white transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}


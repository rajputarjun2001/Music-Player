/**
 * Queue Panel Component - Shows upcoming tracks
 */

import { X, Play } from 'lucide-react';
import usePlayerStore from '../../store/playerStore';
import TrackItem from '../ui/TrackItem';

export default function QueuePanel({ isOpen, onClose }) {
  const { queue, currentIndex, removeFromQueue, setCurrentIndex } = usePlayerStore();

  if (!isOpen) return null;

  const upcomingTracks = queue.slice(currentIndex + 1);
  const previousTracks = queue.slice(0, currentIndex);

  const handlePlayTrack = (track, index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="fixed right-0 top-0 bottom-20 w-80 bg-dark-secondary border-l border-dark-tertiary z-40 overflow-y-auto">
      <div className="p-4 border-b border-dark-tertiary sticky top-0 bg-dark-secondary">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-white font-semibold">Queue</h2>
          <button
            onClick={onClose}
            className="p-1 text-dark-text hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-dark-text">{queue.length} songs in queue</p>
      </div>

      {currentIndex >= 0 && queue[currentIndex] && (
        <div className="p-4 border-b border-dark-tertiary">
          <p className="text-xs text-dark-text uppercase mb-2">Now Playing</p>
          <TrackItem track={queue[currentIndex]} index={currentIndex} showAlbum={false} />
        </div>
      )}

      {upcomingTracks.length > 0 && (
        <div className="p-4">
          <p className="text-xs text-dark-text uppercase mb-2">Next Up</p>
          <div className="space-y-1">
            {upcomingTracks.map((track, idx) => (
              <div key={track.id} className="flex items-center gap-2 group">
                <TrackItem
                  track={track}
                  index={currentIndex + 1 + idx}
                  showAlbum={false}
                  onPlay={handlePlayTrack}
                />
                <button
                  onClick={() => removeFromQueue(currentIndex + 1 + idx)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-dark-text hover:text-white transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {previousTracks.length > 0 && (
        <div className="p-4 border-t border-dark-tertiary">
          <p className="text-xs text-dark-text uppercase mb-2">Previously Played</p>
          <div className="space-y-1 opacity-50">
            {previousTracks.map((track, idx) => (
              <TrackItem key={track.id} track={track} index={idx} showAlbum={false} />
            ))}
          </div>
        </div>
      )}

      {queue.length === 0 && (
        <div className="p-8 text-center">
          <p className="text-dark-text">Your queue is empty</p>
        </div>
      )}
    </div>
  );
}


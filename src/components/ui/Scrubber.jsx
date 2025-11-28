/**
 * Scrubber component for seeking through audio
 */

export default function Scrubber({ currentTime, duration, onSeek, className = '' }) {
  const percentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleChange = (e) => {
    const newTime = (e.target.value / 100) * duration;
    onSeek(newTime);
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <input
        type="range"
        min="0"
        max="100"
        value={percentage}
        onChange={handleChange}
        className="flex-1 h-1 bg-dark-tertiary rounded-lg appearance-none cursor-pointer accent-primary"
        style={{
          background: `linear-gradient(to right, #1DB954 0%, #1DB954 ${percentage}%, #282828 ${percentage}%, #282828 100%)`,
        }}
      />
    </div>
  );
}


/**
 * Global Player Store using Zustand
 * Manages playback state, queue, current track, volume, shuffle, repeat
 */

import { create } from 'zustand';

/**
 * @typedef {Object} Track
 * @property {string} id - Track ID
 * @property {string} title - Track title
 * @property {string} artist - Artist name
 * @property {string} album - Album name
 * @property {number} duration - Duration in seconds
 * @property {string} image - Album art URL
 * @property {string} audioUrl - Audio streaming URL
 */

const usePlayerStore = create((set, get) => ({
      // Current track being played
      currentTrack: null,
      
      // Playback state
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      
      // Queue management
      queue: [],
      currentIndex: -1,
      originalQueue: [], // For shuffle functionality
      
      // Playback modes
      shuffle: false,
      repeat: 'off', // 'off', 'one', 'all'
      
      // Volume (0-100)
      volume: 70,
      isMuted: false,
      
      // Player UI state
      showFullPlayer: false,
      
      // Actions
      setCurrentTrack: (track) => set({ currentTrack: track }),
      
      setPlaying: (isPlaying) => set({ isPlaying }),
      
      togglePlayPause: () => set((state) => ({ isPlaying: !state.isPlaying })),
      
      setCurrentTime: (time) => set({ currentTime: time }),
      
      setDuration: (duration) => set({ duration }),
      
      /**
       * Set the queue and start playing from index 0
       */
      setQueue: (tracks, startIndex = 0) => {
        const queue = Array.isArray(tracks) ? tracks : [];
        set({
          queue,
          originalQueue: [...queue],
          currentIndex: Math.max(0, Math.min(startIndex, queue.length - 1)),
          currentTrack: queue[startIndex] || null,
        });
      },
      
      /**
       * Add tracks to the end of the queue
       */
      addToQueue: (tracks) => {
        const { queue, originalQueue } = get();
        const newTracks = Array.isArray(tracks) ? tracks : [tracks];
        const updatedQueue = [...queue, ...newTracks];
        const updatedOriginal = [...originalQueue, ...newTracks];
        set({
          queue: updatedQueue,
          originalQueue: updatedOriginal,
        });
      },
      
      /**
       * Play next track in queue
       */
      nextTrack: () => {
        const { queue, currentIndex, repeat, shuffle } = get();
        
        if (queue.length === 0) return;
        
        let nextIndex;
        
        if (repeat === 'one') {
          nextIndex = currentIndex;
        } else if (repeat === 'all' && currentIndex === queue.length - 1) {
          nextIndex = 0;
        } else if (currentIndex < queue.length - 1) {
          if (shuffle) {
            // Random track excluding current
            const availableIndices = queue
              .map((_, i) => i)
              .filter(i => i !== currentIndex);
            nextIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
          } else {
            nextIndex = currentIndex + 1;
          }
        } else {
          return; // End of queue
        }
        
        set({
          currentIndex: nextIndex,
          currentTrack: queue[nextIndex],
          currentTime: 0,
        });
      },
      
      /**
       * Play previous track in queue
       */
      previousTrack: () => {
        const { queue, currentIndex, shuffle } = get();
        
        if (queue.length === 0) return;
        
        let prevIndex;
        
        if (currentIndex > 0) {
          if (shuffle) {
            // Random track excluding current
            const availableIndices = queue
              .map((_, i) => i)
              .filter(i => i !== currentIndex);
            prevIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
          } else {
            prevIndex = currentIndex - 1;
          }
        } else {
          prevIndex = queue.length - 1; // Loop to end
        }
        
        set({
          currentIndex: prevIndex,
          currentTrack: queue[prevIndex],
          currentTime: 0,
        });
      },
      
      /**
       * Remove track from queue
       */
      removeFromQueue: (index) => {
        const { queue, currentIndex, originalQueue } = get();
        const newQueue = queue.filter((_, i) => i !== index);
        const newOriginal = originalQueue.filter((_, i) => i !== index);
        
        let newIndex = currentIndex;
        if (index < currentIndex) {
          newIndex = currentIndex - 1;
        } else if (index === currentIndex && newQueue.length > 0) {
          newIndex = Math.min(currentIndex, newQueue.length - 1);
        }
        
        set({
          queue: newQueue,
          originalQueue: newOriginal,
          currentIndex: newIndex,
          currentTrack: newQueue[newIndex] || null,
        });
      },
      
      /**
       * Toggle shuffle mode
       */
      toggleShuffle: () => {
        const { shuffle, queue, originalQueue } = get();
        
        if (!shuffle) {
          // Enable shuffle: randomize queue
          const shuffled = [...queue].sort(() => Math.random() - 0.5);
          set({ shuffle: true, queue: shuffled });
        } else {
          // Disable shuffle: restore original order
          set({ shuffle: false, queue: [...originalQueue] });
        }
      },
      
      /**
       * Cycle through repeat modes: off -> all -> one -> off
       */
      toggleRepeat: () => {
        const { repeat } = get();
        const modes = ['off', 'all', 'one'];
        const currentModeIndex = modes.indexOf(repeat);
        const nextMode = modes[(currentModeIndex + 1) % modes.length];
        set({ repeat: nextMode });
      },
      
      /**
       * Set volume (0-100)
       */
      setVolume: (volume) => {
        const clampedVolume = Math.max(0, Math.min(100, volume));
        set({ volume: clampedVolume, isMuted: clampedVolume === 0 });
      },
      
      /**
       * Toggle mute
       */
      toggleMute: () => {
        const { isMuted, volume } = get();
        if (isMuted) {
          set({ isMuted: false, volume: volume || 70 });
        } else {
          set({ isMuted: true });
        }
      },
      
      /**
       * Toggle full player view
       */
      toggleFullPlayer: () => {
        set((state) => ({ showFullPlayer: !state.showFullPlayer }));
      },
      
      /**
       * Reset player state
       */
      reset: () => {
        set({
          currentTrack: null,
          isPlaying: false,
          currentTime: 0,
          duration: 0,
          queue: [],
          currentIndex: -1,
          originalQueue: [],
        });
      },
    })
);

export default usePlayerStore;


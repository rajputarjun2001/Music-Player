/**
 * Audios API Service Wrapper
 * Handles all API calls for songs, playlists, albums, artists, and search
 */

const API_BASE_URL = 'https://api.audios.com'; // Replace with actual Audios API base URL

/**
 * Generic API fetch helper with error handling
 */
async function fetchAPI(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error at ${endpoint}:`, error);
    throw error;
  }
}

/**
 * Fetch trending/popular tracks
 */
export async function getTrendingTracks(limit = 20) {
  try {
    // Replace with actual Audios API endpoint
    return await fetchAPI(`/tracks/trending?limit=${limit}`);
  } catch (error) {
    // Fallback mock data for development
    return {
      tracks: [
        {
          id: '1',
          title: 'Blinding Lights',
          artist: 'The Weeknd',
          album: 'After Hours',
          duration: 200,
          image: 'https://via.placeholder.com/300',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        },
        {
          id: '2',
          title: 'Watermelon Sugar',
          artist: 'Harry Styles',
          album: 'Fine Line',
          duration: 174,
          image: 'https://via.placeholder.com/300',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        },
      ],
    };
  }
}

/**
 * Fetch recommended playlists
 */
export async function getRecommendedPlaylists(limit = 10) {
  try {
    return await fetchAPI(`/playlists/recommended?limit=${limit}`);
  } catch (error) {
    return {
      playlists: [
        {
          id: '1',
          name: 'Today\'s Top Hits',
          description: 'The most played songs right now',
          image: 'https://via.placeholder.com/300',
          trackCount: 50,
        },
        {
          id: '2',
          name: 'Chill Hits',
          description: 'Kick back to the best new and recent chill hits',
          image: 'https://via.placeholder.com/300',
          trackCount: 30,
        },
      ],
    };
  }
}

/**
 * Fetch popular artists
 */
export async function getPopularArtists(limit = 20) {
  try {
    return await fetchAPI(`/artists/popular?limit=${limit}`);
  } catch (error) {
    return {
      artists: [
        {
          id: '1',
          name: 'The Weeknd',
          image: 'https://via.placeholder.com/300',
          followers: 50000000,
        },
        {
          id: '2',
          name: 'Harry Styles',
          image: 'https://via.placeholder.com/300',
          followers: 40000000,
        },
      ],
    };
  }
}

/**
 * Search for tracks, artists, albums
 */
export async function search(query, type = 'track', limit = 20) {
  try {
    return await fetchAPI(`/search?q=${encodeURIComponent(query)}&type=${type}&limit=${limit}`);
  } catch (error) {
    // Mock search results
    const mockResults = {
      tracks: [],
      artists: [],
      albums: [],
    };

    if (type === 'track' || type === 'all') {
      mockResults.tracks = [
        {
          id: '1',
          title: `${query} - Track 1`,
          artist: 'Artist 1',
          album: 'Album 1',
          duration: 200,
          image: 'https://via.placeholder.com/300',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        },
      ];
    }

    return mockResults;
  }
}

/**
 * Get playlist by ID with tracks
 */
export async function getPlaylist(playlistId) {
  try {
    return await fetchAPI(`/playlists/${playlistId}`);
  } catch (error) {
    return {
      id: playlistId,
      name: 'Sample Playlist',
      description: 'A sample playlist',
      image: 'https://via.placeholder.com/300',
      tracks: [
        {
          id: '1',
          title: 'Track 1',
          artist: 'Artist 1',
          album: 'Album 1',
          duration: 200,
          image: 'https://via.placeholder.com/300',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        },
      ],
    };
  }
}

/**
 * Get album by ID with tracks
 */
export async function getAlbum(albumId) {
  try {
    return await fetchAPI(`/albums/${albumId}`);
  } catch (error) {
    return {
      id: albumId,
      name: 'Sample Album',
      artist: 'Sample Artist',
      image: 'https://via.placeholder.com/300',
      releaseDate: '2023-01-01',
      tracks: [
        {
          id: '1',
          title: 'Track 1',
          artist: 'Sample Artist',
          album: 'Sample Album',
          duration: 200,
          image: 'https://via.placeholder.com/300',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        },
      ],
    };
  }
}

/**
 * Get artist by ID with top tracks and albums
 */
export async function getArtist(artistId) {
  try {
    return await fetchAPI(`/artists/${artistId}`);
  } catch (error) {
    return {
      id: artistId,
      name: 'Sample Artist',
      image: 'https://via.placeholder.com/300',
      followers: 1000000,
      topTracks: [
        {
          id: '1',
          title: 'Top Track 1',
          artist: 'Sample Artist',
          album: 'Album 1',
          duration: 200,
          image: 'https://via.placeholder.com/300',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        },
      ],
      albums: [
        {
          id: '1',
          name: 'Album 1',
          image: 'https://via.placeholder.com/300',
          releaseDate: '2023-01-01',
        },
      ],
    };
  }
}

/**
 * Get audio streaming URL for a track
 */
export async function getStreamUrl(trackId) {
  try {
    const response = await fetchAPI(`/tracks/${trackId}/stream`);
    return response.streamUrl || response.url;
  } catch (error) {
    // Fallback to mock URL
    return 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
  }
}

/**
 * Get user's liked songs (simulated with IndexedDB/localStorage)
 */
export async function getLikedSongs() {
  try {
    const liked = localStorage.getItem('likedSongs');
    if (liked) {
      const songIds = JSON.parse(liked);
      // Fetch full track details for each ID
      const tracks = await Promise.all(
        songIds.map(id => fetchAPI(`/tracks/${id}`))
      );
      return { tracks };
    }
    return { tracks: [] };
  } catch (error) {
    return { tracks: [] };
  }
}

/**
 * Like/unlike a song (simulated)
 */
export async function toggleLikeSong(trackId) {
  try {
    const liked = JSON.parse(localStorage.getItem('likedSongs') || '[]');
    const index = liked.indexOf(trackId);
    
    if (index > -1) {
      liked.splice(index, 1);
    } else {
      liked.push(trackId);
    }
    
    localStorage.setItem('likedSongs', JSON.stringify(liked));
    return { liked: index === -1 };
  } catch (error) {
    console.error('Error toggling like:', error);
    return { liked: false };
  }
}

/**
 * Check if a song is liked
 */
export function isSongLiked(trackId) {
  try {
    const liked = JSON.parse(localStorage.getItem('likedSongs') || '[]');
    return liked.includes(trackId);
  } catch (error) {
    return false;
  }
}


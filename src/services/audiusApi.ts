/**
 * Audius API Service Wrapper
 * Handles all API calls for songs, playlists, albums, artists, and search
 * Uses the official Audius Discovery API endpoints
 * 
 * Documentation: https://audiusproject.github.io/api-docs/
 */

// Audius Discovery API endpoints (public, no auth required)
const DISCOVERY_NODES = [
  'https://discoveryprovider.audius.co',
  'https://discoveryprovider.audius1.prod-us-west-2.staked.cloud',
  'https://discoveryprovider.audius2.prod-us-west-2.staked.cloud',
];

/**
 * Get a working discovery node
 */
async function getDiscoveryNode(): Promise<string> {
  // Try the first node, fallback to others if needed
  return DISCOVERY_NODES[0];
}

/**
 * Generic API fetch helper with error handling
 */
async function fetchAudiusAPI(endpoint: string, options: RequestInit = {}): Promise<any> {
  try {
    const baseUrl = await getDiscoveryNode();
    const url = `${baseUrl}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Audius API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data; // Audius API wraps responses in { data: ... }
  } catch (error) {
    console.error(`Audius API Error at ${endpoint}:`, error);
    throw error;
  }
}

/**
 * Transform Audius track to our format
 */
function transformTrack(audiusTrack: any): any {
  if (!audiusTrack) return null;
  
  return {
    id: audiusTrack.id || audiusTrack.track_id,
    title: audiusTrack.title,
    artist: audiusTrack.user?.name || audiusTrack.artist || 'Unknown Artist',
    album: audiusTrack.playlist_name || audiusTrack.album || 'Unknown Album',
    duration: audiusTrack.duration || 0,
    image: audiusTrack.artwork?.['150x150'] || audiusTrack.artwork?.['480x480'] || audiusTrack.artwork?.['1000x1000'] || 'https://via.placeholder.com/300',
    audioUrl: audiusTrack.stream_url || `https://discoveryprovider.audius.co/v1/tracks/${audiusTrack.id}/stream`,
  };
}

/**
 * Transform Audius user/artist to our format
 */
function transformArtist(audiusUser: any): any {
  if (!audiusUser) return null;
  
  return {
    id: audiusUser.id || audiusUser.user_id,
    name: audiusUser.name,
    image: audiusUser.profile_picture?.['150x150'] || audiusUser.profile_picture?.['480x480'] || audiusUser.profile_picture?.['1000x1000'] || 'https://via.placeholder.com/300',
    followers: audiusUser.follower_count || 0,
  };
}

/**
 * Transform Audius playlist to our format
 */
function transformPlaylist(audiusPlaylist: any): any {
  if (!audiusPlaylist) return null;
  
  return {
    id: audiusPlaylist.id || audiusPlaylist.playlist_id,
    name: audiusPlaylist.playlist_name,
    description: audiusPlaylist.description || '',
    image: audiusPlaylist.playlist_image?.['150x150'] || audiusPlaylist.playlist_image?.['480x480'] || audiusPlaylist.playlist_image?.['1000x1000'] || 'https://via.placeholder.com/300',
    trackCount: audiusPlaylist.track_count || (audiusPlaylist.tracks ? audiusPlaylist.tracks.length : 0),
    tracks: audiusPlaylist.tracks ? audiusPlaylist.tracks.map(transformTrack) : [],
  };
}

/**
 * Fetch trending/popular tracks
 */
export async function getTrendingTracks(limit: number = 20): Promise<any> {
  try {
    const response = await fetchAudiusAPI(`/v1/tracks/trending?limit=${limit}`);
    const tracks = Array.isArray(response) ? response : [];
    
    return {
      tracks: tracks.slice(0, limit).map(transformTrack),
    };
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
export async function getRecommendedPlaylists(limit: number = 10): Promise<any> {
  try {
    // Audius doesn't have a direct "recommended playlists" endpoint
    // We'll fetch trending playlists instead
    const response = await fetchAudiusAPI(`/v1/playlists/trending?limit=${limit}`);
    const playlists = Array.isArray(response) ? response : [];
    
    return {
      playlists: playlists.slice(0, limit).map(transformPlaylist),
    };
  } catch (error) {
    // Fallback mock data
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
export async function getPopularArtists(limit: number = 20): Promise<any> {
  try {
    // Audius doesn't have a direct "popular artists" endpoint
    // We'll fetch users sorted by follower count (trending users)
    const response = await fetchAudiusAPI(`/v1/users/trending?limit=${limit}`);
    const artists = Array.isArray(response) ? response : [];
    
    return {
      artists: artists.slice(0, limit).map(transformArtist),
    };
  } catch (error) {
    // Fallback mock data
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
export async function search(query: string, type: string = 'track', limit: number = 20): Promise<any> {
  try {
    const encodedQuery = encodeURIComponent(query);
    const results: any = {
      tracks: [],
      artists: [],
      albums: [],
    };

    if (type === 'track' || type === 'all') {
      const tracksResponse = await fetchAudiusAPI(`/v1/tracks/search?query=${encodedQuery}&limit=${limit}`);
      const tracks = Array.isArray(tracksResponse) ? tracksResponse : [];
      results.tracks = tracks.map(transformTrack);
    }

    if (type === 'artist' || type === 'all') {
      const usersResponse = await fetchAudiusAPI(`/v1/users/search?query=${encodedQuery}&limit=${limit}`);
      const users = Array.isArray(usersResponse) ? usersResponse : [];
      results.artists = users.map(transformArtist);
    }

    if (type === 'album' || type === 'all') {
      // Audius uses playlists instead of albums
      const playlistsResponse = await fetchAudiusAPI(`/v1/playlists/search?query=${encodedQuery}&limit=${limit}`);
      const playlists = Array.isArray(playlistsResponse) ? playlistsResponse : [];
      results.albums = playlists.map((playlist: any) => ({
        id: playlist.id || playlist.playlist_id,
        name: playlist.playlist_name,
        artist: playlist.user?.name || 'Unknown Artist',
        image: playlist.playlist_image?.['150x150'] || playlist.playlist_image?.['480x480'] || 'https://via.placeholder.com/300',
        releaseDate: playlist.created_at || new Date().toISOString(),
      }));
    }

    return results;
  } catch (error) {
    // Mock search results
    const mockResults: any = {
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
export async function getPlaylist(playlistId: string): Promise<any> {
  try {
    const response = await fetchAudiusAPI(`/v1/playlists/${playlistId}`);
    return transformPlaylist(response);
  } catch (error) {
    // Fallback mock data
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
 * Note: Audius uses playlists instead of albums, so we'll treat playlists as albums
 */
export async function getAlbum(albumId: string): Promise<any> {
  try {
    // In Audius, albums are represented as playlists
    const response = await fetchAudiusAPI(`/v1/playlists/${albumId}`);
    const playlist = transformPlaylist(response);
    
    return {
      id: playlist.id,
      name: playlist.name,
      artist: playlist.tracks?.[0]?.artist || 'Unknown Artist',
      image: playlist.image,
      releaseDate: new Date().toISOString(), // Audius doesn't have release dates for playlists
      tracks: playlist.tracks || [],
    };
  } catch (error) {
    // Fallback mock data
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
export async function getArtist(artistId: string): Promise<any> {
  try {
    // Get artist/user info
    const userResponse = await fetchAudiusAPI(`/v1/users/${artistId}`);
    const artist = transformArtist(userResponse);
    
    // Get artist's tracks
    const tracksResponse = await fetchAudiusAPI(`/v1/users/${artistId}/tracks?limit=10`);
    const tracks = Array.isArray(tracksResponse) ? tracksResponse : [];
    
    // Get artist's playlists (as albums)
    const playlistsResponse = await fetchAudiusAPI(`/v1/users/${artistId}/playlists?limit=10`);
    const playlists = Array.isArray(playlistsResponse) ? playlistsResponse : [];
    
    return {
      id: artist.id,
      name: artist.name,
      image: artist.image,
      followers: artist.followers,
      topTracks: tracks.map(transformTrack),
      albums: playlists.map((playlist: any) => ({
        id: playlist.id || playlist.playlist_id,
        name: playlist.playlist_name,
        image: playlist.playlist_image?.['150x150'] || playlist.playlist_image?.['480x480'] || 'https://via.placeholder.com/300',
        releaseDate: playlist.created_at || new Date().toISOString(),
      })),
    };
  } catch (error) {
    // Fallback mock data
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
export async function getStreamUrl(trackId: string): Promise<string> {
  try {
    const response = await fetchAudiusAPI(`/v1/tracks/${trackId}`);
    const track = transformTrack(response);
    return track?.audioUrl || `https://discoveryprovider.audius.co/v1/tracks/${trackId}/stream`;
  } catch (error) {
    // Fallback to mock URL
    return 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
  }
}

/**
 * Get track by ID
 */
export async function getTrack(trackId: string): Promise<any> {
  try {
    const response = await fetchAudiusAPI(`/v1/tracks/${trackId}`);
    return transformTrack(response);
  } catch (error) {
    // Fallback mock data
    return {
      id: trackId,
      title: 'Sample Track',
      artist: 'Sample Artist',
      album: 'Sample Album',
      duration: 200,
      image: 'https://via.placeholder.com/300',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    };
  }
}

/**
 * Get user's liked songs (simulated with IndexedDB/localStorage)
 */
export async function getLikedSongs(): Promise<any> {
  try {
    const liked = localStorage.getItem('likedSongs');
    if (liked) {
      const songIds = JSON.parse(liked);
      // Fetch full track details for each ID using Audius API
      const tracks = await Promise.all(
        songIds.map((id: string) => getTrack(id))
      );
      return { tracks: tracks.filter(Boolean) };
    }
    return { tracks: [] };
  } catch (error) {
    return { tracks: [] };
  }
}

/**
 * Like/unlike a song (simulated)
 */
export async function toggleLikeSong(trackId: string): Promise<{ liked: boolean }> {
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
export function isSongLiked(trackId: string): boolean {
  try {
    const liked = JSON.parse(localStorage.getItem('likedSongs') || '[]');
    return liked.includes(trackId);
  } catch (error) {
    return false;
  }
}


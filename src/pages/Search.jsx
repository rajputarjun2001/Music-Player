/**
 * Search Page with debounced search
 */

import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { search } from '../services/audiusApi';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import TrackItem from '../components/ui/TrackItem';
import usePlayerStore from '../store/playerStore';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ tracks: [], artists: [], albums: [] });
  const [loading, setLoading] = useState(false);
  const [debounceTimer, setDebounceTimer] = useState(null);
  const navigate = useNavigate();
  const { setQueue, togglePlayPause } = usePlayerStore();

  // Debounced search function
  const performSearch = useCallback(async (searchQuery) => {
    if (!searchQuery.trim()) {
      setResults({ tracks: [], artists: [], albums: [] });
      return;
    }

    setLoading(true);
    try {
      const data = await search(searchQuery, 'all');
      setResults({
        tracks: data.tracks || [],
        artists: data.artists || [],
        albums: data.albums || [],
      });
    } catch (error) {
      console.error('Search error:', error);
      setResults({ tracks: [], artists: [], albums: [] });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Clear previous timer
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    // Set new timer
    const timer = setTimeout(() => {
      performSearch(query);
    }, 300); // 300ms debounce

    setDebounceTimer(timer);

    // Cleanup
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [query, performSearch]);

  const handlePlayTrack = (track, index) => {
    setQueue(results.tracks, index);
    togglePlayPause();
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="relative max-w-md">
          <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-text" />
          <Input
            type="text"
            placeholder="What do you want to listen to?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12"
          />
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12">
          <p className="text-dark-text">Searching...</p>
        </div>
      )}

      {!loading && query && (
        <div className="space-y-8">
          {/* Tracks */}
          {results.tracks.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Songs</h2>
              <div className="space-y-1">
                {results.tracks.map((track, index) => (
                  <TrackItem
                    key={track.id}
                    track={track}
                    index={index}
                    onPlay={handlePlayTrack}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Artists */}
          {results.artists.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Artists</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {results.artists.map((artist) => (
                  <Card
                    key={artist.id}
                    onClick={() => navigate(`/artist/${artist.id}`)}
                    className="p-4 text-center"
                  >
                    {artist.image && (
                      <img
                        src={artist.image}
                        alt={artist.name}
                        className="w-full aspect-square object-cover rounded-full mb-3"
                      />
                    )}
                    <h3 className="font-semibold text-white truncate">{artist.name}</h3>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Albums */}
          {results.albums.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Albums</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {results.albums.map((album) => (
                  <Card
                    key={album.id}
                    onClick={() => navigate(`/album/${album.id}`)}
                    className="p-4"
                  >
                    {album.image && (
                      <img
                        src={album.image}
                        alt={album.name}
                        className="w-full aspect-square object-cover rounded-lg mb-3"
                      />
                    )}
                    <h3 className="font-semibold text-white truncate mb-1">{album.name}</h3>
                    <p className="text-sm text-dark-text truncate">{album.artist}</p>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {results.tracks.length === 0 && results.artists.length === 0 && results.albums.length === 0 && (
            <div className="text-center py-12">
              <p className="text-dark-text">No results found</p>
            </div>
          )}
        </div>
      )}

      {!query && (
        <div className="text-center py-12">
          <p className="text-dark-text">Start typing to search for songs, artists, or albums</p>
        </div>
      )}
    </div>
  );
}


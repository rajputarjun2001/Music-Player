/**
 * Sidebar Navigation Component
 */

import { Home, Search, Library, Heart, Plus, Music } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Library, label: 'Your Library', path: '/library' },
  ];

  const playlistItems = [
    { icon: Plus, label: 'Create Playlist', path: '/playlist/create' },
    { icon: Heart, label: 'Liked Songs', path: '/liked' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-dark h-full flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-2">
          <Music className="w-8 h-8 text-primary" />
          <span className="text-white text-xl font-bold">Music Player</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="px-3 mb-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg mb-1 transition-colors ${
                isActive(item.path)
                  ? 'bg-dark-tertiary text-white'
                  : 'text-dark-text hover:text-white hover:bg-dark-secondary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Playlist Section */}
      <div className="px-3 mb-2">
        {playlistItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg mb-1 transition-colors ${
                isActive(item.path)
                  ? 'bg-dark-tertiary text-white'
                  : 'text-dark-text hover:text-white hover:bg-dark-secondary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Divider */}
      <div className="border-t border-dark-tertiary my-2 mx-3" />

      {/* Playlists List (Placeholder) */}
      <div className="flex-1 overflow-y-auto px-3">
        <p className="text-xs text-dark-text uppercase px-4 py-2">Your Playlists</p>
        <div className="space-y-1">
          {/* Playlists would be loaded here */}
          <p className="text-sm text-dark-text px-4 py-2">No playlists yet</p>
        </div>
      </div>
    </div>
  );
}


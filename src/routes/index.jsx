/**
 * Routes Configuration
 */

import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Auth from '../pages/Auth';
import Home from '../pages/Home';
import Search from '../pages/Search';
import Playlist from '../pages/Playlist';
import Album from '../pages/Album';
import Artist from '../pages/Artist';
import LikedSongs from '../pages/LikedSongs';

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/auth" replace />;
};

export const router = createBrowserRouter([
  {
    path: '/auth',
    element: <Auth />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'search',
        element: <Search />,
      },
      {
        path: 'playlist/:id',
        element: <Playlist />,
      },
      {
        path: 'album/:id',
        element: <Album />,
      },
      {
        path: 'artist/:id',
        element: <Artist />,
      },
      {
        path: 'liked',
        element: <LikedSongs />,
      },
      {
        path: 'library',
        element: <div className="p-8"><p className="text-dark-text">Your Library</p></div>,
      },
    ],
  },
]);


/**
 * Main Layout Component - Wraps all pages with sidebar and header
 */

import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import MiniPlayer from '../player/MiniPlayer';
import FullPlayer from '../player/FullPlayer';

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-dark text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto pb-20">
          <Outlet />
        </main>
      </div>
      <MiniPlayer />
      <FullPlayer />
    </div>
  );
}


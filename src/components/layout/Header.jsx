/**
 * Header Component with navigation controls
 */

import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-dark-secondary bg-opacity-70 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-dark text-white hover:bg-dark-tertiary transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => navigate(1)}
          className="p-2 rounded-full bg-dark text-white hover:bg-dark-tertiary transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button className="px-4 py-2 bg-white text-dark rounded-full font-semibold hover:scale-105 transition-transform">
          Upgrade
        </button>
        <button className="p-2 rounded-full bg-dark text-white hover:bg-dark-tertiary transition-colors">
          <User className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}


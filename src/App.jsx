/**
 * Main App Component
 */

import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { useAudioPlayer } from './hooks/useAudioPlayer';

function App() {
  // Initialize audio player hook globally
  useAudioPlayer();

  return <RouterProvider router={router} />;
}

export default App;


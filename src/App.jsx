import { useState, useEffect } from 'react';
import { Home } from './pages/Home';
import { MomExperience } from './pages/MomExperience';
import { NotFound } from './pages/NotFound';

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window === 'undefined') return '/';
    // Support both pathname and hash routes (#/me or /me)
    const pathname = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
    const hash = window.location.hash.toLowerCase().replace('#', '');
    if (hash === '/me' || hash === 'me') return '/me';
    return pathname;
  });

  useEffect(() => {
    const handleLocationChange = () => {
      const pathname = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
      const hash = window.location.hash.toLowerCase().replace('#', '');
      if (hash === '/me' || hash === 'me') {
        setCurrentPath('/me');
      } else {
        setCurrentPath(pathname);
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateTo = (path) => {
    window.history.pushState(null, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route matching
  if (currentPath === '/' || currentPath === '') {
    return <Home onNavigate={navigateTo} />;
  }

  if (currentPath === '/me') {
    return <MomExperience onGoHome={() => navigateTo('/')} />;
  }

  // Fallback 404
  return <NotFound onGoHome={() => navigateTo('/')} />;
}

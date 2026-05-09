import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function useRouteProgress() {
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 720);

    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  return visible;
}

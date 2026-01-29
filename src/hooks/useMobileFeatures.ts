/* eslint-disable react-hooks/set-state-in-effect */
// src/hooks/useMobileFeatures.ts
import { useState, useEffect } from 'react';

export const useMobileFeatures = () => {
  const [isNative, setIsNative] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Check if running in a native app (e.g., Capacitor)
    setIsNative(
      typeof window !== 'undefined' &&
        (window.navigator.userAgent.includes('Capacitor') ||
          window.navigator.userAgent.includes('Native')),
    );

    // Online/offline detection
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return { isNative, isOnline };
};

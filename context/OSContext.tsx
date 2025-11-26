import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppID, OSContextType, WindowState } from '../types';
import { APPS } from '../constants';

const OSContext = createContext<OSContextType | undefined>(undefined);

const INITIAL_WINDOW_STATE = (id: AppID, width = 600, height = 500): WindowState => ({
  id,
  isOpen: false,
  isMinimized: false,
  isMaximized: false,
  zIndex: 1,
  position: { x: 50 + Math.random() * 50, y: 50 + Math.random() * 50 },
  size: { width, height },
});

export const OSProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<Record<AppID, WindowState>>(() => {
    const initial: any = {};
    APPS.forEach(app => {
      initial[app.id] = INITIAL_WINDOW_STATE(app.id, app.width, app.height);
    });
    return initial;
  });

  const [activeApp, setActiveApp] = useState<AppID | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [maxZIndex, setMaxZIndex] = useState(10);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const focusApp = (id: AppID) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], zIndex: maxZIndex + 1, isMinimized: false }
    }));
    setMaxZIndex(prev => prev + 1);
    setActiveApp(id);
  };

  const openApp = (id: AppID) => {
    setWindows(prev => {
      const windowState = prev[id];
      if (windowState.isOpen) {
        // Already open, just focus and un-minimize
        return {
          ...prev,
          [id]: { ...windowState, isMinimized: false, zIndex: maxZIndex + 1 }
        };
      }
      return {
        ...prev,
        [id]: { ...windowState, isOpen: true, zIndex: maxZIndex + 1, isMinimized: false }
      };
    });
    setMaxZIndex(prev => prev + 1);
    setActiveApp(id);
  };

  const closeApp = (id: AppID) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMaximized: false, isMinimized: false }
    }));
    if (activeApp === id) setActiveApp(null);
  };

  const minimizeApp = (id: AppID) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true }
    }));
    if (activeApp === id) setActiveApp(null);
  };

  const maximizeApp = (id: AppID) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized }
    }));
    focusApp(id);
  };

  return (
    <OSContext.Provider value={{
      windows,
      activeApp,
      openApp,
      closeApp,
      minimizeApp,
      maximizeApp,
      focusApp,
      toggleTheme,
      isDarkMode
    }}>
      {children}
    </OSContext.Provider>
  );
};

export const useOS = () => {
  const context = useContext(OSContext);
  if (!context) {
    throw new Error('useOS must be used within an OSProvider');
  }
  return context;
};

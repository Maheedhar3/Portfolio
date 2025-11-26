import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

export type AppID = 'about' | 'experience' | 'skills' | 'projects' | 'contact' | 'browser' | 'settings' | 'resume';

export interface AppConfig {
  id: AppID;
  title: string;
  icon: LucideIcon;
  component: ReactNode;
  width?: number;
  height?: number;
}

export interface WindowState {
  id: AppID;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface OSContextType {
  windows: Record<AppID, WindowState>;
  activeApp: AppID | null;
  openApp: (id: AppID) => void;
  closeApp: (id: AppID) => void;
  minimizeApp: (id: AppID) => void;
  maximizeApp: (id: AppID) => void;
  focusApp: (id: AppID) => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

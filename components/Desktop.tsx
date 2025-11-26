  import React, { useState, useEffect } from 'react';
  import { useOS } from '../context/OSContext';
  import { FileText, Monitor, Moon, Sun, RefreshCw, HelpCircle, X } from 'lucide-react';
  import Window from './ui/Window';
  import Dock from './Dock';
  import { APPS } from '../constants';
  import { AnimatePresence, motion } from 'framer-motion';

  const Desktop = () => {
    const { windows, isDarkMode, toggleTheme } = useOS();
    const [contextMenu, setContextMenu] = useState<{ x: number, y: number } | null>(null);
    const [showIntro, setShowIntro] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    // Clock Timer
    useEffect(() => {
      const timer = setInterval(() => setCurrentTime(new Date()), 1000);
      return () => clearInterval(timer);
    }, []);

    const handleContextMenu = (e: React.MouseEvent) => {
      e.preventDefault();
      setContextMenu({ x: e.clientX, y: e.clientY });
    };

    const handleDesktopClick = () => {
      setContextMenu(null);
    };

    const handleResumeClick = () => {
      window.open("../source/Resume.pdf", "_blank");
    };

    // Date Formatting
    const timeString = currentTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    const dateString = currentTime.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    const dayString = currentTime.toLocaleDateString('en-US', { weekday: 'long' });

    return (
      <div 
        className={`relative w-full h-screen overflow-hidden bg-center bg-cover transition-all duration-500`}
        style={{
          backgroundImage: isDarkMode 
            ? 'url("https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=2874&auto=format&fit=crop")' 
            : 'url("https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2940&auto=format&fit=crop")'
        }}
        onContextMenu={handleContextMenu}
        onClick={handleDesktopClick}
      >
        {/* Overlay for contrast */}
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />

        {/* Central Clock Widget (Behind Windows) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-white select-none pointer-events-none z-0 drop-shadow-lg">
          <h1 className="text-8xl md:text-9xl font-thin tracking-tighter mb-2 opacity-90">
              {timeString}
          </h1>
          <div className="text-xl md:text-2xl font-light opacity-80 flex items-center gap-3">
              <span>{dateString}</span>
              <span className="w-1 h-1 bg-white rounded-full" />
              <span>{dayString}</span>
          </div>
          <div className="mt-4 text-lg font-medium tracking-widest uppercase opacity-60">
              Maheedhar Baratam
          </div>
        </div>

        {/* Desktop Icons Grid */}
        <div className="absolute top-4 right-4 flex flex-col items-end gap-6 p-4 z-0">
          <DesktopIcon 
            label="Resume.pdf" 
            icon={FileText} 
            onClick={handleResumeClick} 
          />
        </div>

        {/* Help / Intro Icon (Bottom Right) */}
        <div className="absolute bottom-6 right-6 z-10">
          <button 
              onClick={() => setShowIntro(true)}
              className="group flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 p-3 rounded-full text-white transition-all hover:scale-110 shadow-lg"
          >
              <span className="w-0 overflow-hidden group-hover:w-auto group-hover:px-2 transition-all duration-300 text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100">
                  Read Me
              </span>
              <HelpCircle size={24} />
          </button>
        </div>

        {/* Windows Layer */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {APPS.map(app => (
              // Pointer events need to be re-enabled on the window itself
              <div key={app.id} className="pointer-events-auto">
                  <Window config={app} />
              </div>
          ))}
        </div>

        <Dock />

        {/* Context Menu */}
        {contextMenu && (
          <div 
            className="absolute z-[10000] w-48 py-1 rounded-lg bg-white/90 dark:bg-gray-800/90 backdrop-blur-md shadow-xl border border-gray-200 dark:border-gray-700 text-sm"
            style={{ top: contextMenu.y, left: contextMenu.x }}
          >
              <ContextMenuItem onClick={() => window.location.reload()} icon={RefreshCw} label="Refresh" />
              <ContextMenuItem onClick={toggleTheme} icon={isDarkMode ? Sun : Moon} label={isDarkMode ? "Light Mode" : "Dark Mode"} />
              <div className="h-px bg-gray-200 dark:bg-gray-700 my-1" />
              <ContextMenuItem onClick={() => {}} icon={Monitor} label="Change Wallpaper" disabled />
          </div>
        )}

        {/* Intro Modal */}
        <AnimatePresence>
          {showIntro && (
              <div className="absolute inset-0 z-[10001] flex items-center justify-center p-4">
                  <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setShowIntro(false)}
                      className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                  />
                  <motion.div 
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 20 }}
                      className="relative w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700"
                  >
                      <div className="relative h-32 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                          <div className="absolute top-4 right-4">
                              <button onClick={() => setShowIntro(false)} className="text-white/70 hover:text-white transition-colors">
                                  <X size={24} />
                              </button>
                          </div>
                          <h2 className="text-3xl font-bold text-white tracking-tight">OS Portfolio</h2>
                      </div>
                      
                      <div className="p-8">
                          <div className="space-y-6 text-gray-600 dark:text-gray-300">
                              <p className="leading-relaxed">
                                  Welcome to my interactive portfolio! This project is designed to replicate a modern operating system environment right in your browser.
                              </p>
                              
                              <div>
                                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">How to Navigate:</h3>
                                  <ul className="space-y-3">
                                      <li className="flex items-start gap-3">
                                          <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded mt-0.5">
                                              <Monitor size={16} />
                                          </div>
                                          <span>
                                              <strong className="text-gray-900 dark:text-white">Dock (Left):</strong> Hover over the left edge to reveal the dock. Click icons to open applications.
                                          </span>
                                      </li>
                                      <li className="flex items-start gap-3">
                                          <div className="p-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded mt-0.5">
                                              <FileText size={16} />
                                          </div>
                                          <span>
                                              <strong className="text-gray-900 dark:text-white">Desktop:</strong> Double-click desktop icons (like Resume) to interact with them.
                                          </span>
                                      </li>
                                      <li className="flex items-start gap-3">
                                          <div className="p-1.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded mt-0.5">
                                              <Sun size={16} />
                                          </div>
                                          <span>
                                              <strong className="text-gray-900 dark:text-white">Context Menu:</strong> Right-click anywhere on the desktop to access settings like Dark/Light mode.
                                          </span>
                                      </li>
                                  </ul>
                              </div>
                          </div>

                          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 flex justify-end">
                              <button 
                                  onClick={() => setShowIntro(false)}
                                  className="px-6 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium hover:opacity-90 transition-opacity"
                              >
                                  Got it
                              </button>
                          </div>
                      </div>
                  </motion.div>
              </div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const DesktopIcon = ({ label, icon: Icon, onClick }: { label: string, icon: any, onClick: () => void }) => {
    return (
      <div 
        className="group flex flex-col items-center gap-1 w-24 cursor-pointer p-2 rounded hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
        onDoubleClick={onClick}
      >
        <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-lg shadow-md flex items-center justify-center text-blue-500">
          <Icon size={32} />
        </div>
        <span className="text-white text-xs font-medium px-2 py-0.5 rounded shadow-sm bg-black/20 backdrop-blur-sm group-hover:bg-blue-600 transition-colors text-center line-clamp-2">
          {label}
        </span>
      </div>
    )
  }

  const ContextMenuItem = ({ onClick, icon: Icon, label, disabled = false }: { onClick: () => void, icon: any, label: string, disabled?: boolean }) => (
      <button 
          onClick={(e) => { e.stopPropagation(); !disabled && onClick(); }}
          className={`w-full px-4 py-2 flex items-center gap-2 hover:bg-blue-500 hover:text-white dark:text-gray-200 dark:hover:bg-blue-600 transition-colors text-left ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
          <Icon size={14} />
          {label}
      </button>
  )

  export default Desktop;
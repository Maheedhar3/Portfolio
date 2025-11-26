import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Square, Maximize2 } from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { AppConfig } from '../../types';

interface WindowProps {
  config: AppConfig;
}

const Window: React.FC<WindowProps> = ({ config }) => {
  const { windows, closeApp, minimizeApp, maximizeApp, focusApp } = useOS();
  const windowState = windows[config.id];
  const constraintsRef = useRef(null);

  if (!windowState.isOpen) return null;

  return (
    <AnimatePresence>
      {!windowState.isMinimized && (
        <motion.div
          drag={!windowState.isMaximized}
          dragConstraints={{ left: 0, top: 0, right: window.innerWidth - 100, bottom: window.innerHeight - 100 }}
          dragMomentum={false}
          dragElastic={0.05}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: windowState.isMaximized ? 0 : windowState.position.y,
            x: windowState.isMaximized ? 0 : windowState.position.x,
            width: windowState.isMaximized ? '100vw' : windowState.size.width,
            height: windowState.isMaximized ? '100%' : windowState.size.height,
            zIndex: windowState.zIndex,
            borderRadius: windowState.isMaximized ? 0 : 12,
          }}
          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
          onMouseDown={() => focusApp(config.id)}
          className={`absolute flex flex-col overflow-hidden shadow-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 transition-shadow duration-300`}
          style={{
            position: windowState.isMaximized ? 'fixed' : 'absolute',
            top: 0,
            left: 0,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          }}
        >
          {/* Title Bar */}
          <div 
            className="h-10 flex items-center justify-between px-4 bg-gray-100/50 dark:bg-gray-800/50 border-b border-gray-200/50 dark:border-gray-700/50 select-none cursor-default"
            onDoubleClick={() => maximizeApp(config.id)}
          >
            <div className="flex gap-2 group">
              <button
                onClick={(e) => { e.stopPropagation(); closeApp(config.id); }}
                className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center text-[8px] text-transparent hover:text-black/50 transition-colors"
              >
                <X size={8} strokeWidth={4} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); minimizeApp(config.id); }}
                className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center text-[8px] text-transparent hover:text-black/50 transition-colors"
              >
                <Minus size={8} strokeWidth={4} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); maximizeApp(config.id); }}
                className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center text-[8px] text-transparent hover:text-black/50 transition-colors"
              >
                {windowState.isMaximized ? <Minus size={8} strokeWidth={4} /> : <Maximize2 size={6} strokeWidth={4} />}
              </button>
            </div>
            
            <div className="text-xs font-semibold text-gray-700 dark:text-gray-200 flex items-center gap-2">
              <config.icon size={12} />
              <span>{config.title}</span>
            </div>
            
            <div className="w-12" /> {/* Spacer for centering */}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-auto os-scrollbar relative bg-white/50 dark:bg-gray-900/40">
            {config.component}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Window;

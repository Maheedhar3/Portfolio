import React from 'react';
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from 'framer-motion';
import { useOS } from '../context/OSContext';
import { APPS } from '../constants';
import { AppConfig } from '../types';

const Dock = () => {
  const mouseY = useMotionValue(Infinity);

  return (
    <div 
      className="fixed left-4 top-1/2 -translate-y-1/2 z-[9999]"
      onMouseMove={(e) => mouseY.set(e.pageY)}
      onMouseLeave={() => mouseY.set(Infinity)}
    >
      {/* 
        Fixed width container (w-16 = 4rem = 64px).
        items-start ensures left alignment anchor so they grow to the right.
        Overflow visible allows items to pop out of the container.
      */}
      <div className="flex flex-col items-start gap-3 px-2 py-4 w-16 rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-2xl border border-white/20 dark:border-white/10 shadow-lg relative">
        {APPS.map((app) => (
          <DockItem key={app.id} mouseY={mouseY} app={app} />
        ))}
      </div>
    </div>
  );
};

interface DockItemProps {
  mouseY: MotionValue<number>;
  app: AppConfig;
}

const DockItem: React.FC<DockItemProps> = ({ mouseY, app }) => {
  const { openApp, windows } = useOS();
  const ref = React.useRef<HTMLButtonElement>(null);
  
  const distance = useTransform(mouseY, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
    return val - bounds.y - bounds.height / 2;
  });

  // Base width 48px, Grows to 84px.
  // Container is 64px (w-16) with 8px padding (px-2).
  // 48px fits perfectly (8+48+8 = 64).
  // 84px will overflow the container by 20px to the right.
  const widthSync = useTransform(distance, [-150, 0, 150], [48, 84, 48]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  const isOpen = windows[app.id]?.isOpen;

  return (
    <div className="relative group flex items-center">
      {/* Active Indicator (Dot) - Positioned relative to the button's left side */}
      <div 
        className="absolute -left-1 w-1 h-1 rounded-full bg-gray-800 dark:bg-gray-200 transition-opacity duration-300 z-10" 
        style={{ opacity: isOpen ? 1 : 0 }} 
      />

      <motion.button
        ref={ref}
        style={{ width, height: width }}
        onClick={() => openApp(app.id)}
        className="relative rounded-xl bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-700 dark:to-gray-900 flex items-center justify-center shadow-lg border border-white/20 dark:border-white/10 overflow-hidden shrink-0 origin-left"
        whileTap={{ scale: 0.85 }}
      >
        <app.icon className="w-1/2 h-1/2 text-gray-700 dark:text-gray-200" strokeWidth={1.5} />
        
        {/* Simple glossy reflection */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
      </motion.button>
      
      {/* Tooltip */}
      <div className="absolute left-full ml-3 px-2 py-1 rounded bg-gray-800/80 dark:bg-white/90 text-white dark:text-gray-900 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none backdrop-blur-sm whitespace-nowrap z-50">
        {app.title}
        {/* Tooltip Arrow */}
        <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-y-4 border-y-transparent border-r-4 border-r-gray-800/80 dark:border-r-white/90" />
      </div>
    </div>
  );
};

export default Dock;
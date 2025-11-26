import React, { useState, useEffect } from 'react';
import Desktop from './components/Desktop';
import { OSProvider } from './context/OSContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText} from 'lucide-react';

export const APPS = [
  {
    id: 'resume',
    title: 'Resume.pdf',
    icon: FileText,
    width: 720,
    height: 900,
    minWidth: 500,
    minHeight: 600,
    content: (
      <iframe
        src="source\Resume.pdf"
        title="Resume"
        className="w-full h-full bg-white"
      />
    ),
  }
];

const BootScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500); // 2.5s boot time
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[99999]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col items-center"
      >
        {/* Logo/Icon */}
        <div className="w-24 h-24 mb-8 relative">
           <div className="absolute inset-0 border-4 border-white/20 rounded-full animate-[spin_3s_linear_infinite]" />
           <div className="absolute inset-2 border-4 border-t-white border-transparent rounded-full animate-[spin_2s_linear_infinite]" />
           <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-3xl">M</div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div 
                className="h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
            />
        </div>
      </motion.div>
    </motion.div>
  );
};

const App = () => {
  const [isBooted, setIsBooted] = useState(false);

  return (
    <OSProvider>
      <div className="antialiased w-full h-screen overflow-hidden select-none">
        <AnimatePresence>
          {!isBooted && <BootScreen onComplete={() => setIsBooted(true)} />}
        </AnimatePresence>
        
        {isBooted && (
            <motion.div
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full"
            >
                <Desktop />
            </motion.div>
        )}
      </div>
    </OSProvider>
  );
};

export default App;

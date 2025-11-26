import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Lock, Home } from 'lucide-react';

const BrowserApp = () => {
  const [url, setUrl] = useState('https://Maheedhar.B/portfolio');
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleRefresh();
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      {/* Browser Toolbar */}
      <div className="flex items-center gap-4 px-4 py-2 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex gap-2 text-gray-500">
            <button className="hover:text-gray-800 dark:hover:text-white transition-colors"><ArrowLeft size={16} /></button>
            <button className="hover:text-gray-800 dark:hover:text-white transition-colors"><ArrowRight size={16} /></button>
            <button onClick={handleRefresh} className={`hover:text-gray-800 dark:hover:text-white transition-colors ${isLoading ? 'animate-spin' : ''}`}><RotateCw size={16} /></button>
        </div>

        {/* Address Bar */}
        <form onSubmit={handleSubmit} className="flex-1">
            <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-green-600 dark:text-green-500">
                    <Lock size={12} />
                </div>
                <input 
                    type="text" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-sm py-1.5 pl-8 pr-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                />
            </div>
        </form>
      </div>

      {/* Browser Content */}
      <div className="flex-1 relative overflow-hidden bg-white dark:bg-gray-900">
        {isLoading && (
             <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-black/50 backdrop-blur-sm z-10">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
             </div>
        )}
        
        {/* Placeholder Content Area - In a real app this could be an iframe or dynamic content render */}
        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-10 text-center">
            <Home size={64} className="mb-4 opacity-20" />
            <h2 className="text-xl font-bold mb-2">Welcome to Sub Web</h2>
            <p className="max-w-md">
                This is a simulated browser environment. In a production build, this could embed live project previews via iframes.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
                 <div className="p-4 rounded border border-dashed border-gray-300 dark:border-gray-700">
                    <div className="w-full h-20 bg-gray-100 dark:bg-gray-800 rounded mb-2"></div>
                    <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-3/4"></div>
                 </div>
                 <div className="p-4 rounded border border-dashed border-gray-300 dark:border-gray-700">
                    <div className="w-full h-20 bg-gray-100 dark:bg-gray-800 rounded mb-2"></div>
                    <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-1/2"></div>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BrowserApp;

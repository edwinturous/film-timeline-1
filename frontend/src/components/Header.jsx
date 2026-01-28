import React from 'react';
import { Film } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-amber-500/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Film className="w-8 h-8 text-amber-500" />
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              Hindi Cinema Timeline
            </h1>
          </div>
          <div className="text-amber-500 font-semibold text-sm md:text-base">
            1970 - 2025
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
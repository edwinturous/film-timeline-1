import React from 'react';
import { Film } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-amber-950/10 to-black"></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <Film className="w-20 h-20 text-amber-500 mx-auto mb-8 animate-pulse" />
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          How Bollywood
          <br />
          <span className="text-amber-500">Evolved</span>
          <br />
          Over 55 Years
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
          From the golden age of the 1970s to the digital era of 2025,
          explore how Hindi cinema transformed across genres, themes, and storytelling.
        </p>
        
        <div className="text-gray-400 text-sm">
          By <span className="text-amber-500 font-semibold">Hindi Cinema Timeline</span>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-amber-500 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-amber-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
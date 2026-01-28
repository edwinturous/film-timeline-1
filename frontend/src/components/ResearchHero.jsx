import React from 'react';
import { Heart } from 'lucide-react';

const ResearchHero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/10 to-black"></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <Heart className="w-20 h-20 text-red-500 mx-auto mb-8" style={{ opacity: 0.5 }} />
        
        <h1 className="md:text-6xl lg:text-7xl !font-bold !text-4xl mb-8 text-white">
          Why did Romance Lose 
          <br />
          <span className="text-red-500">Theatrical Dominance In Bollywood</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
          An analysis of 560 top-grossing Hindi films from 1970–2025
        </p>
        
        <div className="text-gray-400 italic max-w-2xl mx-auto mb-8">
          "Cinema adapted to a society that no longer feels safe enough to feel."
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-red-500 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-red-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>);

};

export default ResearchHero;
import React, { useState, useEffect } from 'react';
import MovieTile from './MovieTile';
import { Calendar } from 'lucide-react';

const YearSection = ({ yearData }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="mb-6"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Calendar className="w-4 h-4 text-amber-500" />
        <h2 className="text-xl md:text-2xl font-bold text-amber-500">
          {yearData.year}
        </h2>
        <div className="flex-1 h-0.5 bg-gradient-to-r from-amber-500/50 to-transparent"></div>
      </div>
      
      <div 
        className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: '#f59e0b #1a1a1a',
        }}
      >
        {yearData.movies.map((movie, index) => (
          <MovieTile key={index} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default YearSection;
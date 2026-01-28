import React from 'react';
import YearSection from './YearSection';

const TimelineView = ({ moviesData }) => {
  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Complete Timeline
          </h2>
          <p className="text-gray-400 text-lg">
            Every year, every film, color-coded by genre
          </p>
        </div>
        
        <div className="space-y-6">
          {[...moviesData].reverse().map((yearData) => (
            <YearSection key={yearData.year} yearData={yearData} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineView;
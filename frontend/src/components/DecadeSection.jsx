import React, { useState, useEffect } from 'react';
import { getGenreColor } from '../data/mockMovies';

const DecadeSection = ({ decade, startYear, endYear, moviesData, title, description }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById(`decade-${decade}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [decade]);

  const decadeMovies = moviesData.filter(
    (yearData) => yearData.year >= startYear && yearData.year <= endYear
  );

  // Count genres
  const genreCounts = {};
  decadeMovies.forEach((yearData) => {
    yearData.movies.forEach((movie) => {
      const mainGenre = movie.genre.split(' ')[0];
      genreCounts[mainGenre] = (genreCounts[mainGenre] || 0) + 1;
    });
  });

  const totalMovies = decadeMovies.reduce((sum, year) => sum + year.movies.length, 0);

  return (
    <section
      id={`decade-${decade}`}
      className="min-h-screen flex items-center py-20"
      style={{
        opacity: isVisible ? 1 : 0.3,
        transition: 'opacity 0.8s ease',
      }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div className="space-y-6">
            <div className="text-amber-500 text-lg font-semibold">
              {startYear} - {endYear}
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              {title}
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">{description}</p>
            <div className="pt-4">
              <div className="text-2xl font-bold text-white mb-2">
                {totalMovies} Films
              </div>
              <div className="text-gray-400">across {decadeMovies.length} years</div>
            </div>
          </div>

          {/* Right Side - Visualization */}
          <div className="space-y-8">
            {/* Genre Distribution */}
            <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20">
              <h3 className="text-xl font-bold text-white mb-6">Genre Breakdown</h3>
              <div className="space-y-4">
                {Object.entries(genreCounts)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 8)
                  .map(([genre, count]) => {
                    const percentage = ((count / totalMovies) * 100).toFixed(1);
                    const color = getGenreColor(genre);
                    return (
                      <div key={genre} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300 font-medium">{genre}</span>
                          <span className="text-amber-500 font-bold">
                            {count} ({percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-1000"
                            style={{
                              width: isVisible ? `${percentage}%` : '0%',
                              backgroundColor: color,
                            }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Movie Grid Preview */}
            <div className="grid grid-cols-10 gap-1">
              {decadeMovies.slice(0, 5).map((yearData) =>
                yearData.movies.map((movie, idx) => {
                  const color = getGenreColor(movie.genre);
                  return (
                    <div
                      key={`${yearData.year}-${idx}`}
                      className="aspect-square rounded-sm transition-transform hover:scale-110 cursor-pointer"
                      style={{ backgroundColor: color }}
                      title={`${movie.name} (${movie.genre})`}
                    ></div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DecadeSection;
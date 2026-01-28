import React, { useState, useEffect } from 'react';
import { getGenreColor } from '../data/mockMovies';

const NarrativeSlide = ({ 
  id, 
  slideNumber,
  title, 
  observation,
  insight,
  dataPoints,
  moviesData,
  yearRange,
  highlightGenre,
  showComparison = false,
  comparisonData = null,
  chartTitle = null
}) => {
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

    const element = document.getElementById(id);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [id]);

  const getYearData = (startYear, endYear) => {
    const filtered = moviesData.filter(
      (yearData) => yearData.year >= startYear && yearData.year <= endYear
    );
    
    const genreCounts = {};
    filtered.forEach((yearData) => {
      yearData.movies.forEach((movie) => {
        const mainGenre = movie.genre.split(' ')[0];
        genreCounts[mainGenre] = (genreCounts[mainGenre] || 0) + 1;
      });
    });
    
    const total = filtered.reduce((sum, year) => sum + year.movies.length, 0);
    return { genreCounts, total };
  };

  return (
    <section
      id={id}
      className="min-h-screen flex items-center py-20"
      style={{
        opacity: isVisible ? 1 : 0.3,
        transition: 'opacity 0.8s ease',
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Slide Number */}
          <div className="text-red-500 text-sm font-bold mb-4 tracking-wider">
            SLIDE {slideNumber}
          </div>
          
          {/* Title */}
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
            {title}
          </h2>
          
          {/* Observation */}
          <div className="mb-8 space-y-4">
            {observation.map((text, idx) => (
              <p key={idx} className="text-lg md:text-xl text-gray-300 leading-relaxed">
                {text}
              </p>
            ))}
          </div>
          
          {/* Data Visualization */}
          {yearRange && (
            <div className="mb-12">
              {chartTitle && (
                <h3 className="text-xl font-bold text-amber-500 mb-6 text-center">{chartTitle}</h3>
              )}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {showComparison && comparisonData ? (
                comparisonData.map((period, idx) => {
                  const data = getYearData(period.start, period.end);
                  return (
                    <div key={idx} className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20">
                      <h3 className="text-xl font-bold text-white mb-6 whitespace-pre-line text-center">{period.label}</h3>
                      <div className="space-y-4">
                        {Object.entries(data.genreCounts)
                          .sort(([, a], [, b]) => b - a)
                          .slice(0, 5)
                          .map(([genre, count]) => {
                            const percentage = ((count / data.total) * 100).toFixed(1);
                            const color = getGenreColor(genre);
                            const isHighlighted = highlightGenre && genre.toLowerCase().includes(highlightGenre.toLowerCase());
                            return (
                              <div key={genre} className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className={`font-medium ${isHighlighted ? 'text-white text-lg' : 'text-gray-400'}`}>
                                    {genre}
                                  </span>
                                  <span className={`font-bold ${isHighlighted ? 'text-red-500 text-lg' : 'text-amber-500'}`}>
                                    {percentage}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                                  <div
                                    className="h-full rounded-full transition-all duration-1000"
                                    style={{
                                      width: isVisible ? `${percentage}%` : '0%',
                                      backgroundColor: isHighlighted ? '#ef4444' : color,
                                    }}
                                  ></div>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20 lg:col-span-2">
                  <div className="space-y-4">
                    {(() => {
                      const data = getYearData(yearRange.start, yearRange.end);
                      return Object.entries(data.genreCounts)
                        .sort(([, a], [, b]) => b - a)
                        .slice(0, 6)
                        .map(([genre, count]) => {
                          const percentage = ((count / data.total) * 100).toFixed(1);
                          const color = getGenreColor(genre);
                          const isHighlighted = highlightGenre && genre.toLowerCase().includes(highlightGenre.toLowerCase());
                          return (
                            <div key={genre} className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className={`font-medium ${isHighlighted ? 'text-white text-lg' : 'text-gray-400'}`}>
                                  {genre}
                                </span>
                                <span className={`font-bold ${isHighlighted ? 'text-red-500 text-lg' : 'text-amber-500'}`}>
                                  {count} films ({percentage}%)
                                </span>
                              </div>
                              <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-1000"
                                  style={{
                                    width: isVisible ? `${percentage}%` : '0%',
                                    backgroundColor: isHighlighted ? '#ef4444' : color,
                                  }}
                                ></div>
                              </div>
                            </div>
                          );
                        });
                    })()}
                  </div>
                </div>
              )}
              </div>
            </div>
          )}
          
          {/* Data Points */}
          {dataPoints && dataPoints.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
              {dataPoints.map((point, idx) => (
                <div key={idx} className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 text-center">
                  <div className="text-2xl md:text-3xl font-bold text-red-500 mb-2">{point.value}</div>
                  <div className="text-sm text-gray-300 whitespace-pre-line leading-tight">{point.label}</div>
                </div>
              ))}
            </div>
          )}
          
          {/* Insight */}
          {insight && (
            <div className="bg-gradient-to-r from-red-500/20 to-amber-500/20 border-l-4 border-red-500 rounded-r-xl p-8">
              <div className="text-sm text-red-500 font-bold mb-2 tracking-wider">KEY INSIGHT</div>
              <p className="text-xl md:text-2xl text-white font-semibold leading-relaxed">
                {insight}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NarrativeSlide;
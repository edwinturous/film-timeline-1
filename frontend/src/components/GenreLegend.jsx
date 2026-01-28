import React from 'react';

const GenreLegend = () => {
  const genres = [
    { name: 'Action', color: '#ef4444' },
    { name: 'Romance', color: '#10b981' },
    { name: 'Comedy', color: '#f59e0b' },
    { name: 'Drama', color: '#3b82f6' },
    { name: 'Thriller', color: '#f97316' },
    { name: 'Horror', color: '#a855f7' },
    { name: 'Sci-Fi', color: '#06b6d4' },
    { name: 'Musical', color: '#ec4899' },
    { name: 'Historical', color: '#92400e' },
    { name: 'Sports', color: '#14b8a6' },
    { name: 'Crime', color: '#dc2626' },
    { name: 'Social', color: '#6366f1' },
  ];

  return (
    <div className="mb-12 bg-black/40 backdrop-blur-sm rounded-xl p-6 border border-amber-500/20">
      <h3 className="text-xl font-bold text-amber-500 mb-4">Genre Colors</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {genres.map((genre) => (
          <div key={genre.name} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: genre.color }}
            ></div>
            <span className="text-gray-300 text-sm">{genre.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenreLegend;
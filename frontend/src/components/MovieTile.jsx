import React, { useState } from 'react';
import { getGenreColor } from '../data/mockMovies';

const MovieTile = ({ movie }) => {
  const [isHovered, setIsHovered] = useState(false);
  const genreColor = getGenreColor(movie.genre);

  return (
    <div
      className="relative group cursor-pointer flex-shrink-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '64px',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        transform: isHovered ? 'translateY(-2px) scale(1.08)' : 'translateY(0) scale(1)',
      }}
    >
      <div
        className="rounded border h-full"
        style={{
          backgroundColor: isHovered ? `${genreColor}20` : `${genreColor}10`,
          borderColor: genreColor,
          boxShadow: isHovered ? `0 4px 12px ${genreColor}40` : 'none',
          transition: 'all 0.3s ease',
          minHeight: '40px',
          padding: '4px',
        }}
      >
        <h3 className="font-semibold text-white mb-1 line-clamp-2" style={{ fontSize: '7px', lineHeight: '8px' }}>
          {movie.name}
        </h3>
        <div
          className="inline-block rounded font-medium text-white"
          style={{ 
            backgroundColor: genreColor,
            fontSize: '5px',
            padding: '2px 3px',
            lineHeight: '6px'
          }}
        >
          {movie.genre}
        </div>
      </div>
    </div>
  );
};

export default MovieTile;
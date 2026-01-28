import React from 'react';

const IntroSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8 text-center">
          <p className="text-2xl md:text-3xl text-gray-200 leading-relaxed font-light">
            Lush green valleys. Violins in the background.
            A hero chases the heroine. Millions fall in love.
          </p>
          
          <p className="text-xl text-gray-400 leading-relaxed">
            Romance dominated Bollywood for decades. But after years of love stories,
            the industry moved on — to action, thrillers, and social dramas.
          </p>
          
          <div className="pt-8">
            <div className="inline-block px-6 py-3 bg-amber-500/10 border border-amber-500/30 rounded-full">
              <span className="text-amber-500 font-semibold">550+ Films • 56 Years • 12 Genres</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
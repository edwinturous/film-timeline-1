import React from 'react';
import { FileSearch, BarChart3, Database } from 'lucide-react';

const MethodologySection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Research Methodology
            </h2>
            <p className="text-gray-400 text-lg">
              How this analysis was conducted
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20 text-center">
              <Database className="w-12 h-12 text-amber-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Data Source</h3>
              <p className="text-gray-300 leading-relaxed">
                Top 10 commercially successful Hindi films per year from 1970 to 2025
              </p>
            </div>
            
            <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20 text-center">
              <FileSearch className="w-12 h-12 text-amber-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Sample Size</h3>
              <p className="text-gray-300 leading-relaxed">
                560 films analyzed across 56 years, categorized by dominant genre
              </p>
            </div>
            
            <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20 text-center">
              <BarChart3 className="w-12 h-12 text-amber-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Analysis Focus</h3>
              <p className="text-gray-300 leading-relaxed">
                Genre distribution, box office patterns, and theatrical revenue dynamics
              </p>
            </div>
          </div>
          
          <div className="mt-12 bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 text-center">
            <p className="text-amber-500 font-semibold text-lg">
              Only films with theatrical releases were included • OTT-first releases excluded
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
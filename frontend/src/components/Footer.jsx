import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-amber-500/20 py-8 mt-16">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 text-gray-400">
          <span>Celebrating 55 Years of Hindi Cinema</span>
          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
        </div>
        <p className="text-gray-500 text-sm mt-2">
          © {new Date().getFullYear()} Hindi Cinema Timeline. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
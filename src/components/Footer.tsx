import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 flex justify-center items-center p-4 sm:p-6 md:p-8">
      <div className="flex items-center space-x-2 text-gray-400">
        <span className="text-xs sm:text-sm md:text-base">Built on</span>
        <span className="text-xs sm:text-sm md:text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          DeSo blockchain
        </span>
        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 animate-pulse"></div>
      </div>
    </footer>
  );
};

export default Footer;
import React from 'react';

const MainContent: React.FC = () => {
  return (
    <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 text-center">
      {/* Cosmic river flowing effect */}
      <div className="cosmic-river"></div>
      
      {/* Flowing cosmic streams effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="cosmic-stream absolute top-1/4 left-1/4 w-72 h-72 sm:w-96 sm:h-96"></div>
        <div className="cosmic-stream absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-80 sm:h-80" style={{ animationDelay: '2s' }}></div>
        <div className="cosmic-stream absolute top-1/2 left-1/2 w-48 h-48 sm:w-60 sm:h-60 transform -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Main message */}
      <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-tight mb-6 sm:mb-8 text-white">
          Imagine world where every thought you publish is{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-medium">
            monetizable
          </span>{' '}
          and impossible to{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-medium">
            censor
          </span>
          .
        </h2>
        
        <p className="text-lg sm:text-xl md:text-2xl text-blue-300 font-medium mb-8 sm:mb-12">
          #ezify_post2earn
        </p>
      </div>

      {/* Publish button */}
      <div className="relative">
        <button className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 transition-all duration-300 transform hover:scale-110 shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/50">
          {/* Multiple pulse effects for more cosmic feel */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-ping opacity-20"></div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-ping opacity-15" style={{ animationDelay: '0.5s' }}></div>
          
          {/* Earth icon */}
          <div className="relative z-10">
            <svg className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          
          {/* Tooltip */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="bg-black/90 text-white text-xs sm:text-sm px-3 py-1 rounded-lg whitespace-nowrap backdrop-blur-sm">
              Publish to the world
            </div>
          </div>
        </button>
        
        {/* Orbital rings around button */}
        <div className="absolute inset-0 rounded-full border border-blue-500/20 animate-spin" style={{ animationDuration: '20s' }}></div>
        <div className="absolute inset-0 rounded-full border border-purple-500/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
      </div>
    </main>
  );
};

export default MainContent;
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="relative z-10 flex justify-between items-center p-4 sm:p-6 md:p-8">
      {/* Logo */}
      <div className="flex items-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-wider">
          ezify
        </h1>
      </div>

      {/* User Info */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        <div className="text-right">
          <div className="flex items-center space-x-1 sm:space-x-2 mb-1">
            <span className="text-gray-300 text-xs sm:text-sm md:text-base">@charbetETH</span>
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white text-xs sm:text-sm">🧙‍♂️</span>
            </div>
          </div>
          <div className="text-xs sm:text-sm text-gray-400 font-mono hidden sm:block">
            BC1YLiVJ....KyganLDJ
          </div>
          <div className="text-xs text-gray-400 font-mono sm:hidden">
            BC1Y...LDJ
          </div>
        </div>
        <button className="p-1.5 sm:p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200">
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
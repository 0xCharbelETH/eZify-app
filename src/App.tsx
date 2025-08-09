import React from 'react';
import StarField from './components/StarField';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen cosmic-bg flex flex-col relative overflow-hidden">
      {/* Animated starfield background */}
      <StarField />
      
      {/* Main layout */}
      <Header />
      <MainContent />
      <Footer />
      
      {/* Floating cosmic particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-twinkle"></div>
        <div className="absolute top-1/3 right-20 w-1 h-1 bg-blue-300 rounded-full animate-twinkle" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-purple-300 rounded-full animate-twinkle" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-2/3 right-1/3 w-1 h-1 bg-pink-300 rounded-full animate-twinkle" style={{ animationDelay: '3s' }}></div>
      </div>
    </div>
  );
}

export default App;
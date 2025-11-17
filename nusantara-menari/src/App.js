import React from 'react';
import Navbar from './components/Navbar';
import MapSection from './components/MapSection';
import HeroSection from './components/HeroSection';
import CarouselSection from './components/CarouselSection';
import LeaderboardSection from './components/LeaderboardSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="pt-16">
        <MapSection />
        <HeroSection />
        <CarouselSection />
        <LeaderboardSection />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}

export default App;

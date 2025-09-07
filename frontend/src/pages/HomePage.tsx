import React from 'react';
import HeroSection from '../components/HeroSection';
import ComparisonSection from '../components/ComparisonSection';
import SeedSection from '../components/SeedSection';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <HeroSection />
      <ComparisonSection />
      <SeedSection />
    </div>
  );
};

export default HomePage;

import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MetricsSection from './components/MetricsSection';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import './App.css';
import CallToAction from './components/CallToAction';

function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <MetricsSection />
      <FeaturesSection />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;

// src/App.js
import React from 'react';
import HeroSection from './components/Hero';
import JobsList from './components/JobList';
import './styles/App.css';
import PPAList from './components/PPAList';
import CareerTips from './components/CareerTips';
import Tips from './components/Tips';
import Footer from './components/Footer';
import JobSearch from './components/JobSearch';

function App() {
  return (
    <div className="App">
      <HeroSection />
      <JobsList />
      <PPAList/>
      <CareerTips/>
      <Tips/>
      <Footer/>
      
    </div>
  );
}

export default App;
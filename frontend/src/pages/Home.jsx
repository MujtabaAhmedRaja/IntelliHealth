import React from 'react';
import Hero from '../components/sections/Hero';
import ProblemStatement from '../components/sections/ProblemStatement';
import Features from '../components/sections/Features';
import ProductHighlight from '../components/sections/ProductHighlight';
import Roadmap from '../components/sections/Roadmap';
import Stats from '../components/sections/Stats';
import CTA from '../components/sections/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <ProblemStatement />
      <Features />
      <ProductHighlight />
      <Roadmap />
      <Stats />
      <CTA />
    </>
  );
};

export default Home;

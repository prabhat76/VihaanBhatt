import React from 'react';
import HeroSection from '../components/HeroSection';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';

const Home: React.FC = () => (
  <>
    <HeroSection />
    <Gallery />
    <Testimonials />
  </>
);

export default Home;

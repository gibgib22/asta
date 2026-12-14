import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Services from './Services';
import CargoTypes from './CargoTypes';
import Fleet from './Fleet';
import Gallery from './Gallery';
import Contact from './Contact';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import { SiteContentProvider } from '@/contexts/SiteContent';

const AppLayout: React.FC = () => {
  return (
    <SiteContentProvider>
      <div className="min-h-screen bg-white font-sans text-gray-900">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <CargoTypes />
          <Fleet />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </SiteContentProvider>
  );
};

export default AppLayout;

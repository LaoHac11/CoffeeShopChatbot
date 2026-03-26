import React from 'react';
import { Hero } from './Hero';
import { Products } from './Products';
import { Benefits } from './Benefits';
import { Testimonials } from './Testimonials';
import { Cta } from './Cta';
import { Page } from '../App';
import { LeadCapture } from './LeadCapture';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Products />
      <Benefits />
      <Testimonials />
      <LeadCapture />
      <Cta onNavigate={onNavigate} />
    </>
  );
};
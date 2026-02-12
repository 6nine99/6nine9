
import React, { useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Benefits from './components/Benefits';
import Process from './components/Process';
import CTA from './components/CTA';
import Footer from './components/Footer';

export const FadeInSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    const current = domRef.current;
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  return (
    <div className="fade-in-section" ref={domRef}>
      {children}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-obsidian font-sans selection:bg-indigo-primary selection:text-white">
      <Header />
      <main>
        <Hero />
        <FadeInSection><About /></FadeInSection>
        <FadeInSection><Services /></FadeInSection>
        <FadeInSection><Benefits /></FadeInSection>
        <FadeInSection><Process /></FadeInSection>
        <FadeInSection><CTA /></FadeInSection>
      </main>
      <Footer />
    </div>
  );
};

export default App;

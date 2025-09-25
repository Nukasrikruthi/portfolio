import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  useEffect(() => {
    // Add scroll animation observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <div className="fade-in-up">
          <Hero />
        </div>
        <div className="fade-in-up">
          <About />
        </div>
        <div className="fade-in-up">
          <Experience />
        </div>
        <div className="fade-in-up">
          <Skills />
        </div>
        <div className="fade-in-up">
          <Services />
        </div>
        <div className="fade-in-up">
          <Projects />
        </div>
        <div className="fade-in-up">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;

import './index.css';
import { useEffect, useRef, useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Pricing from './components/Pricing';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Topics from './components/Topics';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

function CustomCursor() {
  const [isMobile, setIsMobile] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHover, setIsHover] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(pointer: coarse)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    const moveDot = (e: MouseEvent) => {
      dotX = e.clientX;
      dotY = e.clientY;
    };

    let raf: number;
    const animate = () => {
      ringX += (dotX - ringX) * 0.12;
      ringY += (dotY - ringY) * 0.12;
      if (dotRef.current) {
        dotRef.current.style.left = dotX + 'px';
        dotRef.current.style.top = dotY + 'px';
      }
      if (ringRef.current) {
        ringRef.current.style.left = ringX + 'px';
        ringRef.current.style.top = ringY + 'px';
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const onMouseover = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.matches('a, button, [data-cursor-hover]')) setIsHover(true);
    };
    const onMouseout = () => setIsHover(false);

    window.addEventListener('mousemove', moveDot);
    document.addEventListener('mouseover', onMouseover);
    document.addEventListener('mouseout', onMouseout);
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', moveDot);
      document.removeEventListener('mouseover', onMouseover);
      document.removeEventListener('mouseout', onMouseout);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (isMobile) return null;

  return (
    <div className={isHover ? 'cursor-hover' : ''}>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
}

function App() {
  return (
    <div id="app-shell" className="min-h-screen bg-ink text-cream transition-colors duration-300">
      <div className="relative z-10">
        <CustomCursor />
        <Navbar />
        <Hero />
        <Marquee />
        <Services />
        <Pricing />
        <WhyChooseUs />
        <Portfolio />
        <Process />
        <Testimonials />
        <Topics />
        <CTA />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;

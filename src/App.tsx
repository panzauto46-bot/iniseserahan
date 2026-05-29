/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { AmbientElements } from './components/AmbientElements';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const footerWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);

    gsap.ticker.lagSmoothing(0);

    let progressTween: gsap.core.Tween | null = null;

    if (progressBarRef.current) {
      progressTween = gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      });
    }

    ScrollTrigger.refresh();

    return () => {
      progressTween?.kill();
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, [loading]);

  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 1.15, ease: 'power3.out' }
      );

      gsap.fromTo(
        footerWrapRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.18 }
      );
    });

    return () => ctx.revert();
  }, [loading]);

  return (
    <div className="bg-brand-cream min-h-screen text-brand-dark selection:bg-brand-gold/30 selection:text-brand-dark relative isolate">
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      <CustomCursor />
      <AmbientElements />

      <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
        <div className="page-orb page-orb-blush left-[-10rem] top-[8vh]" />
        <div className="page-orb page-orb-gold right-[-12rem] top-[18vh]" />
        <div className="page-orb page-orb-cream left-[18%] bottom-[-12rem]" />
        <div className="page-grain" />
      </div>

      <div className="scroll-progress-shell" aria-hidden="true">
        <div
          ref={progressBarRef}
          className="scroll-progress-core origin-left scale-x-0 will-change-transform"
        />
        <div className="scroll-progress-glow" />
      </div>

      <main ref={mainRef} className={loading ? 'opacity-0' : 'opacity-100'}>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </div>
  );
}

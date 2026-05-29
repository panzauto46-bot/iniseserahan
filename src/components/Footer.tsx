import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wipeRef.current,
        { scaleY: 1 },
        {
          scaleY: 0,
          transformOrigin: 'top',
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative bg-brand-cream text-brand-dark py-12 px-6 overflow-hidden">
      <div ref={wipeRef} className="absolute inset-0 bg-brand-dark z-10 origin-top" />

      <div className="relative z-0 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-serif">Ini Seserahan</h2>
          <p className="font-light text-brand-dark/60 mt-2 text-sm italic">Sentuhan elegan untuk hari istimewa Anda.</p>
        </div>

        <div className="text-center md:text-right text-brand-dark/50 text-sm font-light">
          <p>&copy; {new Date().getFullYear()} Ini Seserahan. Seluruh hak cipta dilindungi.</p>
          <p className="mt-1">Pejaten Barat, Jakarta Selatan</p>
        </div>
      </div>
    </footer>
  );
};

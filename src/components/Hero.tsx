import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton } from './MagneticButton';
import { SplitTextTitle } from '../utils/text';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        taglineRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 1.5, ease: 'power3.out' }
      );

      gsap.to(bgLayerRef.current, {
        yPercent: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(midLayerRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(fgLayerRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      const orbs = midLayerRef.current?.querySelectorAll('.hero-orb');
      orbs?.forEach((orb, i) => {
        gsap.to(orb, {
          y: `+=${20 + i * 10}`,
          x: `+=${15 - i * 5}`,
          duration: 3 + i,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-cream pt-20">
      <div
        ref={bgLayerRef}
        className="absolute -top-[10%] inset-x-0 h-[120%] z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-multiply will-change-transform"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop')" }}
      />

      <div className="absolute inset-0 z-0 bg-gradient-to-b from-brand-cream/55 via-brand-cream/35 to-brand-cream" />

      <div ref={midLayerRef} className="absolute inset-0 z-[5] pointer-events-none will-change-transform">
        <div className="hero-orb absolute top-1/4 left-1/4 w-32 h-32 bg-brand-champagne rounded-full blur-[40px]" />
        <div className="hero-orb absolute bottom-1/4 right-1/4 w-48 h-48 bg-brand-blush rounded-full blur-[50px]" />
        <div className="hero-orb absolute top-1/3 right-1/3 w-24 h-24 bg-brand-gold rounded-full blur-[30px]" />
      </div>

      <div ref={fgLayerRef} className="relative z-10 flex flex-col items-center text-center px-6 will-change-transform">
        <div className="relative">
          <div className="hero-title-glow" aria-hidden="true" />

          <h1 className="hero-premium-title text-5xl md:text-7xl lg:text-9xl font-serif leading-tight tracking-tight">
            <span className="hero-premium-line hero-premium-line-top">
              <SplitTextTitle text="Ini" className="premium-word premium-word-soft" />
            </span>
            <span className="hero-premium-line hero-premium-line-bottom">
              <SplitTextTitle text="Seserahan" className="premium-word premium-word-strong italic" />
            </span>
          </h1>

          <span className="premium-spark premium-spark-1" aria-hidden="true">{'\u2726'}</span>
          <span className="premium-spark premium-spark-2" aria-hidden="true">{'\u2727'}</span>
          <span className="premium-spark premium-spark-3" aria-hidden="true">{'\u2726'}</span>
        </div>

        <p ref={taglineRef} className="mt-8 text-lg md:text-xl font-light text-brand-dark/80 max-w-xl tracking-wide opacity-0">
          Sentuhan elegan untuk seserahan, hantaran, dan sangjit di hari istimewa Anda.
        </p>

        <div className="mt-12 opacity-0 animate-[fadeIn_1s_ease-out_2s_forwards]">
          <MagneticButton
            as="a"
            href="#koleksi"
            className="px-8 py-4 bg-transparent border border-brand-gold text-brand-dark hover:bg-brand-gold hover:text-white transition-colors duration-500 rounded-full font-medium tracking-widest text-sm uppercase"
          >
            Lihat Koleksi
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

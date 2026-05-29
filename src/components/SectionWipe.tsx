import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionWipeProps {
  children: React.ReactNode;
  color?: string;
}

export const SectionWipe: React.FC<SectionWipeProps> = ({ children, color = '#F2E8DF' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        gsap.set(wipeRef.current, { display: 'none' });
        gsap.set(contentRef.current, { opacity: 1, y: 0, filter: 'blur(0px)' });
        return;
      }

      gsap.set(wipeRef.current, { scaleX: 1, transformOrigin: 'right center' });
      gsap.set(contentRef.current, { opacity: 0, y: 56, filter: 'blur(16px)' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          once: true,
        },
      });

      tl.to(wipeRef.current, {
        scaleX: 0,
        duration: 1.35,
        ease: 'power3.inOut',
      })
      .to(contentRef.current, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.05,
        ease: 'power3.out',
      }, 0.28);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden">
      <div 
        ref={wipeRef} 
        className="absolute inset-0 z-50 pointer-events-none will-change-transform" 
        style={{ background: `linear-gradient(90deg, ${color} 0%, ${color} 72%, rgba(255,255,255,0.9) 100%)` }}
      />
      <div ref={contentRef} className="will-change-[opacity,transform,filter]">
        {children}
      </div>
    </div>
  );
};

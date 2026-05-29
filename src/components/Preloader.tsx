import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Simulate loading progress
      const counter = { val: 0 };
      
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            scale: 1.1,
            duration: 1,
            ease: 'power3.inOut',
            onComplete
          });
        }
      });

      // SVG Draw animation
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        
        tl.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 3,
          ease: 'power3.inOut'
        }, 0);
      }

      // Counter animation
      tl.to(counter, {
        val: 100,
        duration: 3,
        ease: 'power3.inOut',
        onUpdate: () => {
          setProgress(Math.round(counter.val));
        }
      }, 0);

      // Fade out text slightly before end
      tl.to(textRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: 'power2.in'
      }, "-=0.5");

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-brand-cream text-brand-dark"
    >
      <div className="relative w-32 h-32 md:w-48 md:h-48 mb-8">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-brand-gold stroke-[2]">
          <path 
            ref={pathRef}
            d="M50 10 C 20 10, 10 40, 50 90 C 90 40, 80 10, 50 10" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
        </svg>
      </div>
      
      <div ref={textRef} className="flex flex-col items-center overflow-hidden">
        <div className="text-4xl md:text-6xl font-serif text-brand-dark tabular-nums tracking-tighter">
          {progress}%
        </div>
        <div className="mt-2 text-sm tracking-[0.3em] uppercase text-brand-gold font-medium opacity-80">
          Mempersiapkan
        </div>
      </div>
    </div>
  );
};

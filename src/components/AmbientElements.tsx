import React, { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';

export const AmbientElements: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate a fixed number of ambient elements
  const elements = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      size: Math.random() * 10 + 5, // 5px to 15px
      startX: Math.random() * 100, // vw
      startY: Math.random() * 100, // vh
      delay: Math.random() * 5,
      opacity: Math.random() * 0.18 + 0.08,
      blur: Math.random() * 1.6,
      drift: Math.random() * 180 + 80,
      type: Math.random() > 0.5 ? 'petal' : 'sparkle'
    }));
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const q = gsap.utils.selector(containerRef);
      
      q('.ambient-el').forEach((el) => {
        const target = el as HTMLElement;
        const opacity = Number(target.dataset.opacity || '0.18');
        const drift = Number(target.dataset.drift || '120');

        gsap.fromTo(target, {
          opacity: 0,
          scale: 0.72,
        }, {
          opacity,
          scale: 1,
          duration: 1.8,
          ease: 'power2.out',
          delay: Number(target.dataset.delay || '0'),
        });

        if (prefersReducedMotion) return;

        const randomY = Math.random() * 200 - 100;
        const randomX = Math.random() * 100 - 50;
        const randomRot = Math.random() * 360;
        
        gsap.to(target, {
          y: `+=${randomY}`,
          x: `+=${randomX}`,
          rotation: `+=${randomRot}`,
          duration: Math.random() * 10 + 10,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: Math.random() * -10, // Start at different points
        });

        gsap.to(target, {
          yPercent: drift,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.5,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-multiply">
      {elements.map((el) => (
        <div
          key={el.id}
          className={`ambient-el absolute opacity-20 will-change-transform ${
            el.type === 'petal'
              ? 'bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),rgba(230,207,195,0.95))] rounded-[100%_0_100%_0]'
              : 'bg-[radial-gradient(circle,rgba(255,246,221,0.95),rgba(194,168,120,0.88))] rounded-full'
          }`}
          data-delay={el.delay}
          data-opacity={el.opacity}
          data-drift={el.drift}
          style={{
            width: el.size,
            height: el.size,
            left: `${el.startX}vw`,
            top: `${el.startY}vh`,
            filter: `blur(${el.blur}px)`,
          }}
        />
      ))}
    </div>
  );
};

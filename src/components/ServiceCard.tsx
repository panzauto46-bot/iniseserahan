import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface ServiceCardProps {
  title: string;
  desc: string;
  icon: any;
  img: string;
  video?: string;
  imgClassName?: string;
  isWide?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, desc, icon: Icon, img, video, imgClassName = '', isWide }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const xTo = gsap.quickTo(card, 'rotateY', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(card, 'rotateX', { duration: 0.5, ease: 'power3' });

    let mediaDriftTween: gsap.core.Tween | null = null;

    if (!prefersReducedMotion && mediaRef.current) {
      mediaDriftTween = gsap.to(mediaRef.current, {
        scale: 1.05,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      const { left, top, width, height } = card.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;

      xTo(x * 18);
      yTo(-y * 18);
    };

    const handleMouseEnter = () => {
      gsap.to(card, {
        scale: 1.02,
        y: -6,
        boxShadow: '0 30px 60px -18px rgba(194, 168, 120, 0.38)',
        duration: 0.45,
        ease: 'power2.out',
      });
      gsap.to(bgRef.current, {
        opacity: 1,
        duration: 0.4,
      });
      gsap.to(iconRef.current, {
        rotation: 15,
        scale: 1.1,
        duration: 0.4,
        ease: 'back.out(2)',
      });
      if (!prefersReducedMotion && sheenRef.current) {
        gsap.fromTo(
          sheenRef.current,
          { xPercent: -130, opacity: 0 },
          { xPercent: 130, opacity: 0.72, duration: 0.95, ease: 'power2.out' }
        );
      }
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
      
      gsap.to(card, {
        scale: 1,
        y: 0,
        boxShadow: '0 10px 30px rgba(42, 31, 22, 0.08)',
        duration: 0.4,
        ease: 'power2.out',
      });
      gsap.to(bgRef.current, {
        opacity: 0,
        duration: 0.4,
      });
      gsap.to(iconRef.current, {
        rotation: 0,
        scale: 1,
        duration: 0.4,
      });
      gsap.to(sheenRef.current, {
        opacity: 0,
        duration: 0.2,
      });
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      mediaDriftTween?.kill();
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div 
      ref={cardRef}
      data-cursor="interactive"
      className={`group relative overflow-hidden rounded-2xl bg-brand-champagne/30 will-change-transform aspect-[4/5] shadow-[0_10px_30px_rgba(42,31,22,0.08)] ${isWide ? 'lg:aspect-[16/10] lg:col-span-1 xl:col-span-1' : ''}`}
      style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
    >
      <div ref={mediaRef} className="absolute inset-0 translate-z-0 service-media-layer">
        <img src={img} alt={title} className={`w-full h-full object-cover opacity-80 ${imgClassName}`} />
        {video ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={img}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover opacity-90 motion-reduce:hidden ${imgClassName}`}
          >
            <source src={video} type="video/mp4" />
          </video>
        ) : null}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/40 to-transparent translate-z-0" />
      <div className="absolute inset-0 border border-white/15 rounded-2xl pointer-events-none" />
      <div
        ref={sheenRef}
        className="absolute inset-y-0 left-[-40%] w-[40%] bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 pointer-events-none mix-blend-screen skew-x-[-24deg]"
      />

      <div 
        ref={bgRef}
        className="absolute inset-0 bg-gradient-to-t from-brand-gold/80 via-brand-gold/20 to-transparent opacity-0 mix-blend-overlay translate-z-0" 
      />

      <div className="absolute inset-0 p-8 flex flex-col justify-end pointer-events-none" style={{ transform: 'translateZ(30px)' }}>
        <div 
          ref={iconRef}
          className="w-12 h-12 rounded-full bg-brand-cream/20 backdrop-blur-md flex items-center justify-center mb-6 text-brand-cream border border-brand-cream/30"
        >
          <Icon size={24} />
        </div>
        <h3 className="text-3xl font-serif text-brand-cream mb-3">{title}</h3>
        <div className="overflow-hidden">
          <p className="text-brand-cream/90 font-light translate-y-0 opacity-100 md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 line-clamp-3">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
};

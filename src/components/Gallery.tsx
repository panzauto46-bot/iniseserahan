import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionWipe } from './SectionWipe';

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: '/instagram/gallery/gallery-01.jpg', alt: 'Galeri Ini Seserahan 1' },
  { src: '/instagram/gallery/gallery-02.jpg', alt: 'Galeri Ini Seserahan 2' },
  { src: '/instagram/gallery/gallery-03.jpg', alt: 'Galeri Ini Seserahan 3' },
  { src: '/instagram/gallery/gallery-04.jpg', alt: 'Galeri Ini Seserahan 4' },
  { src: '/instagram/gallery/gallery-05.jpg', alt: 'Galeri Ini Seserahan 5' },
  { src: '/instagram/gallery/gallery-06.jpg', alt: 'Galeri Ini Seserahan 6' },
  { src: '/instagram/gallery/gallery-07.jpg', alt: 'Galeri Ini Seserahan 7' },
  { src: '/instagram/gallery/gallery-08.jpg', alt: 'Galeri Ini Seserahan 8' },
  { src: '/instagram/gallery/gallery-09.jpg', alt: 'Galeri Ini Seserahan 9' },
  { src: '/instagram/gallery/gallery-10.jpg', alt: 'Galeri Ini Seserahan 10' },
  { src: '/instagram/gallery/gallery-11.jpg', alt: 'Galeri Ini Seserahan 11' },
  { src: '/instagram/gallery/gallery-12.jpg', alt: 'Galeri Ini Seserahan 12' },
  { src: '/instagram/gallery/gallery-13.jpg', alt: 'Galeri Ini Seserahan 13' },
  { src: '/instagram/gallery/gallery-14.jpg', alt: 'Galeri Ini Seserahan 14' },
  { src: '/instagram/gallery/gallery-15.jpg', alt: 'Galeri Ini Seserahan 15' },
];

const topRowImages = galleryImages.slice(0, 8);
const bottomRowImages = galleryImages.slice(8);

const renderGalleryCard = (
  image: { src: string; alt: string },
  index: number,
  imageRef: (el: HTMLImageElement | null) => void,
  keyPrefix: string,
) => (
  <div
    key={`${keyPrefix}-${index}-${image.src}`}
    data-cursor="interactive"
    className="relative h-72 w-56 overflow-hidden rounded-[1.75rem] bg-brand-champagne/30 shadow-[0_18px_45px_rgba(42,31,22,0.12)] sm:h-80 sm:w-64 md:h-96 md:w-80 flex-shrink-0 group transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(42,31,22,0.16)]"
  >
    <img
      ref={imageRef}
      src={image.src}
      alt={image.alt}
      className="h-full w-full object-cover will-change-[filter,transform] transition-transform duration-700 group-hover:scale-105"
      style={{ filter: 'grayscale(100%) blur(10px)' }}
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/18 via-transparent to-brand-cream/5 transition-opacity duration-500 group-hover:opacity-60 pointer-events-none" />
  </div>
);

export const Gallery: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeRef2 = useRef<HTMLDivElement>(null);
  const galleryImagesRef = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    let slowDown: (() => void) | null = null;
    let speedUp: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let topTween: gsap.core.Tween | null = null;
      let bottomTween: gsap.core.Tween | null = null;

      gsap.fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );

      if (prefersReducedMotion) {
        gsap.set(galleryImagesRef.current, {
          filter: 'grayscale(0%) blur(0px)',
        });
        return;
      }

      if (marqueeRef.current) {
        const distance = marqueeRef.current.scrollWidth / 2;
        topTween = gsap.fromTo(
          marqueeRef.current,
          { x: 0 },
          {
            x: -distance,
            ease: 'none',
            duration: 34,
            repeat: -1,
          },
        );
      }

      if (marqueeRef2.current) {
        const distance = marqueeRef2.current.scrollWidth / 2;
        bottomTween = gsap.fromTo(
          marqueeRef2.current,
          { x: -distance },
          {
            x: 0,
            ease: 'none',
            duration: 34,
            repeat: -1,
          },
        );
      }

      galleryImagesRef.current.forEach((img, index) => {
        if (!img) return;

        ScrollTrigger.create({
          trigger: containerRef.current,
          start: 'top 60%',
          onEnter: () => {
            gsap.to(img, {
              filter: 'grayscale(0%) blur(0px)',
              duration: 2,
              delay: (index % 8) * 0.08,
              ease: 'power2.inOut',
            });
          },
          once: true,
        });
      });

      slowDown = () => {
        topTween?.timeScale(0.3);
        bottomTween?.timeScale(0.3);
      };

      speedUp = () => {
        topTween?.timeScale(1);
        bottomTween?.timeScale(1);
      };

      marqueeRef.current?.addEventListener('mouseenter', slowDown);
      marqueeRef.current?.addEventListener('mouseleave', speedUp);
      marqueeRef2.current?.addEventListener('mouseenter', slowDown);
      marqueeRef2.current?.addEventListener('mouseleave', speedUp);
    }, containerRef);

    return () => {
      if (slowDown && speedUp) {
        marqueeRef.current?.removeEventListener('mouseenter', slowDown);
        marqueeRef.current?.removeEventListener('mouseleave', speedUp);
        marqueeRef2.current?.removeEventListener('mouseenter', slowDown);
        marqueeRef2.current?.removeEventListener('mouseleave', speedUp);
      }
      ctx.revert();
    };
  }, []);

  const topLoopImages = [...topRowImages, ...topRowImages];
  const bottomLoopImages = [...bottomRowImages, ...bottomRowImages];

  return (
    <SectionWipe color="#E6CFC3">
      <section ref={containerRef} className="py-24 bg-brand-cream overflow-hidden">
        <div ref={headingRef} className="text-center mb-16 px-6">
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark">Galeri <span className="italic text-brand-gold">Inspirasi</span></h2>
          <p className="mt-4 text-sm uppercase tracking-[0.28em] text-brand-gold/80">
            15 inspirasi pilihan dari Instagram Ini Seserahan
          </p>
        </div>

        <div className="relative flex flex-col gap-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-brand-cream via-brand-cream/80 to-transparent md:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-brand-cream via-brand-cream/80 to-transparent md:w-24" />

          <div className="overflow-hidden">
            <div ref={marqueeRef} className="flex w-max gap-6 px-3 md:px-6">
              {topLoopImages.map((image, i) =>
                renderGalleryCard(
                  image,
                  i,
                  (el) => {
                    galleryImagesRef.current[i] = el;
                  },
                  'top',
                ),
              )}
            </div>
          </div>

          <div className="overflow-hidden">
            <div ref={marqueeRef2} className="flex w-max gap-6 px-3 md:px-6">
              {bottomLoopImages.map((image, i) =>
                renderGalleryCard(
                  image,
                  i,
                  (el) => {
                    galleryImagesRef.current[topLoopImages.length + i] = el;
                  },
                  'bottom',
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    </SectionWipe>
  );
};

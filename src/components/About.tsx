import React, { startTransition, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { SectionWipe } from './SectionWipe';
import { scrambleText } from '../utils/text';

gsap.registerPlugin(ScrollTrigger);

const aboutSlides = [
  {
    src: '/instagram/about-1.png',
    alt: 'Foto seserahan dari Instagram Ini Seserahan slide pertama',
  },
  {
    src: '/instagram/about-2.png',
    alt: 'Foto seserahan dari Instagram Ini Seserahan slide kedua',
  },
];

const instagramPostUrl = 'https://www.instagram.com/p/DO5BPbrkrLP/?img_index=1';

export const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mediaShellRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLSpanElement>(null);
  const title2Ref = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 80%',
        onEnter: () => {
          if (title1Ref.current) scrambleText(title1Ref.current, 'Keindahan');
          if (title2Ref.current) scrambleText(title2Ref.current, 'Detail.');
        },
        once: true,
      });

      gsap.from(textRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
      });

      gsap.fromTo(
        mediaShellRef.current,
        { scale: 1.12, yPercent: -8 },
        {
          scale: 1,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      statsRef.current.forEach((stat) => {
        if (!stat) return;
        const targetNumber = parseInt(stat.getAttribute('data-target') || '0', 10);

        gsap.to(stat, {
          innerHTML: targetNumber,
          duration: 2,
          ease: 'power2.out',
          snap: { innerHTML: 1 },
          scrollTrigger: {
            trigger: stat,
            start: 'top 80%',
          },
          onUpdate: function () {
            if (this.targets()[0]) {
              const value = Math.ceil(Number(this.targets()[0].innerHTML) || 0);
              this.targets()[0].innerHTML = value.toLocaleString('id-ID');
            }
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isPaused || aboutSlides.length <= 1) return;

    const intervalId = window.setInterval(() => {
      startTransition(() => {
        setActiveIndex((currentIndex) => (currentIndex + 1) % aboutSlides.length);
      });
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  const goToSlide = (index: number) => {
    startTransition(() => {
      setActiveIndex(index);
    });
  };

  const goToPrevious = () => {
    startTransition(() => {
      setActiveIndex((currentIndex) => (currentIndex - 1 + aboutSlides.length) % aboutSlides.length);
    });
  };

  const goToNext = () => {
    startTransition(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % aboutSlides.length);
    });
  };

  return (
    <SectionWipe color="#F2E8DF">
      <section ref={containerRef} className="py-32 px-6 bg-brand-blush/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative">
            <div
              ref={mediaShellRef}
              className="relative z-10"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl relative bg-brand-cream shadow-[0_30px_70px_rgba(194,168,120,0.18)]">
                <div
                  className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                  {aboutSlides.map((slide, index) => (
                    <figure key={slide.src} className="relative h-full w-full flex-shrink-0">
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        className="w-full h-full object-cover"
                        loading={index === 0 ? 'eager' : 'lazy'}
                      />
                      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-dark/40 via-brand-dark/10 to-transparent pointer-events-none" />
                    </figure>
                  ))}
                </div>

                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-4 pointer-events-none">
                  <button
                    type="button"
                    onClick={goToPrevious}
                    className="pointer-events-auto w-11 h-11 rounded-full bg-brand-cream/85 backdrop-blur-sm border border-brand-gold/30 text-brand-dark flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                    aria-label="Lihat foto sebelumnya"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    className="pointer-events-auto w-11 h-11 rounded-full bg-brand-cream/85 backdrop-blur-sm border border-brand-gold/30 text-brand-dark flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                    aria-label="Lihat foto berikutnya"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {aboutSlides.map((slide, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => goToSlide(index)}
                        className={`h-2.5 rounded-full transition-all duration-500 ${
                          isActive ? 'w-10 bg-brand-gold' : 'w-2.5 bg-brand-gold/35 hover:bg-brand-gold/60'
                        }`}
                        aria-label={`Buka slide ${index + 1}`}
                        aria-pressed={isActive}
                      />
                    );
                  })}
                </div>

                <a
                  href={instagramPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm tracking-wide text-brand-dark/70 hover:text-brand-gold transition-colors"
                >
                  <Instagram size={16} />
                  Lihat unggahan di Instagram
                </a>
              </div>
            </div>

            <div className="absolute -top-10 -right-10 w-32 h-32 border border-brand-gold rounded-full opacity-50" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 border border-brand-gold rounded-full opacity-30" />
          </div>

          <div className="w-full lg:w-1/2" ref={textRef}>
            <h4 className="uppercase tracking-widest text-brand-gold text-sm font-medium mb-4">Tentang Kami</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark leading-tight mb-8">
              Merangkai <span ref={title1Ref}>Keindahan</span> di <br />
              <span className="italic text-brand-gold">Setiap <span ref={title2Ref}>Detail.</span></span>
            </h2>
            <div className="space-y-6 text-brand-dark/70 font-light text-lg">
              <p>
                Berbasis di Pejaten Barat, Jakarta Selatan, <strong>Ini Seserahan</strong> menghadirkan seserahan, hantaran, dan sangjit yang dirancang selaras dengan karakter setiap pasangan.
              </p>
              <p>
                Bagi kami, setiap detail adalah bentuk doa dan perhatian. Karena itu, kami memadukan material pilihan, palet warna lembut, dan sentuhan dekorasi yang anggun agar setiap karya terasa personal, rapi, dan berkelas.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-16 pt-8 border-t border-brand-champagne">
              <div>
                <div className="flex items-end mb-2">
                  <span ref={(el) => (statsRef.current[0] = el)} data-target="1034" className="text-4xl md:text-5xl font-serif text-brand-dark">0</span>
                  <span className="text-brand-gold text-2xl font-serif">+</span>
                </div>
                <p className="text-sm uppercase tracking-wider text-brand-dark/60">Postingan</p>
              </div>
              <div>
                <div className="flex items-end mb-2">
                  <span ref={(el) => (statsRef.current[1] = el)} data-target="2439" className="text-4xl md:text-5xl font-serif text-brand-dark">0</span>
                </div>
                <p className="text-sm uppercase tracking-wider text-brand-dark/60">Pengikut</p>
              </div>
              <div>
                <div className="flex items-end mb-2">
                  <span ref={(el) => (statsRef.current[2] = el)} data-target="2000" className="text-4xl md:text-5xl font-serif text-brand-dark">0</span>
                  <span className="text-brand-gold text-2xl font-serif">+</span>
                </div>
                <p className="text-sm uppercase tracking-wider text-brand-dark/60">Klien Bahagia</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SectionWipe>
  );
};

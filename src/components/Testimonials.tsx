import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import { SectionWipe } from './SectionWipe';
import { scrambleText } from '../utils/text';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  { name: 'Aurel & Atta', text: 'Detail seserahannya mewah dan rapi. Bunganya segar, kotaknya berkelas, dan keseluruhan tampilannya benar-benar mempercantik hari bahagia kami.' },
  { name: 'Siska & Dimas', text: 'Pelayanannya cepat dan ramah. Kami juga dibantu menyesuaikan warna dengan tema acara, dan hasil akhirnya jauh lebih indah dari yang kami bayangkan.' },
  { name: 'Rina & Yoga', text: 'Ringbox akriliknya cantik sekali, pengerjaannya rapi, dan selesai tepat waktu. Cocok untuk calon pengantin yang menginginkan hasil elegan.' },
  { name: 'Dewi & Andhika', text: 'Untuk acara sangjit, nuansa oriental modernnya terasa pas. Hantarannya dipuji keluarga karena tampil manis, mewah, dan berkelas.' },
  { name: 'Putri & Kevin', text: 'Mahar rancang khususnya cantik dan artistik. Kami merasa tenang mempercayakan seserahan dan mahar pernikahan kepada Ini Seserahan.' }
];

export const Testimonials: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLSpanElement>(null);
  const title2Ref = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let slowDown: (() => void) | null = null;
    let speedUp: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const q = gsap.utils.selector(sectionRef);

      if (containerRef.current) {
        if (!prefersReducedMotion) {
          const marqueeTween = gsap.to(containerRef.current, {
            x: '-50%',
            ease: 'none',
            duration: 35,
            repeat: -1,
          });

          slowDown = () => marqueeTween.timeScale(0.28);
          speedUp = () => marqueeTween.timeScale(1);
          containerRef.current.addEventListener('mouseenter', slowDown);
          containerRef.current.addEventListener('mouseleave', speedUp);
        }
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          if (title1Ref.current) scrambleText(title1Ref.current, 'Cerita');
          if (title2Ref.current) scrambleText(title2Ref.current, 'Bahagia');
        },
        once: true
      });

      gsap.from(q('.testimonial-card'), {
        y: 60,
        opacity: 0,
        stagger: 0.08,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 68%',
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      if (containerRef.current && slowDown && speedUp) {
        containerRef.current.removeEventListener('mouseenter', slowDown);
        containerRef.current.removeEventListener('mouseleave', speedUp);
      }
      ctx.revert();
    };
  }, []);

  // Double the reviews to create the continuous loop
  const loopReviews = [...reviews, ...reviews];

  return (
    <SectionWipe color="#C2A878">
      <section ref={sectionRef} className="py-24 bg-brand-champagne/40 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-brand-champagne/40 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-brand-champagne/40 to-transparent z-10 pointer-events-none" />
        
        <div className="text-center mb-16 px-6 relative z-20">
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark">
            <span ref={title1Ref}>Cerita</span> <span className="italic text-brand-gold" ref={title2Ref}>Bahagia</span>
          </h2>
        </div>

        <div className="w-[300vw] md:w-[200vw] flex flex-nowrap" ref={containerRef}>
          <div className="flex gap-8 pl-8 md:pl-32">
            {loopReviews.map((review, i) => (
              <div 
                key={i} 
                data-cursor="interactive"
                className="testimonial-card w-[85vw] sm:w-[60vw] md:w-96 p-10 bg-brand-cream/92 rounded-2xl shadow-[0_18px_40px_rgba(42,31,22,0.08)] border border-brand-gold/20 flex-shrink-0 flex flex-col justify-between backdrop-blur-[2px] transition-transform duration-500 hover:-translate-y-1"
              >
                <div>
                  <Quote className="text-brand-gold/40 mb-6" size={32} />
                  <p className="text-brand-dark/80 font-light text-lg mb-8 italic line-clamp-4">
                    "{review.text}"
                  </p>
                </div>
                <div>
                  <div className="w-10 h-[1px] bg-brand-gold mb-4" />
                  <h4 className="font-serif text-xl text-brand-dark">{review.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SectionWipe>
  );
};

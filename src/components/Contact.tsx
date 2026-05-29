import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Instagram, Phone } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { SectionWipe } from './SectionWipe';
import { scrambleText } from '../utils/text';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const title1Ref = useRef<HTMLSpanElement>(null);
  const title2Ref = useRef<HTMLSpanElement>(null);
  const waPulseRef = useRef<HTMLDivElement>(null);
  const waContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scramble Title
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          if (title1Ref.current) scrambleText(title1Ref.current, 'Siap Wujudkan');
          if (title2Ref.current) scrambleText(title2Ref.current, 'Seserahan Impian?');
        },
        once: true
      });

      // WhatsApp Button Pulse Ring Animation
      if (waPulseRef.current) {
        gsap.to(waPulseRef.current, {
          scale: 1.5,
          opacity: 0,
          duration: 1.5,
          repeat: -1,
          ease: "power2.out",
        });
      }

      // WhatsApp Button Idle Bounce
      if (waContainerRef.current) {
        gsap.to(waContainerRef.current, {
          y: -8,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <SectionWipe color="#2C2A28">
      <section ref={sectionRef} className="py-32 px-6 bg-brand-dark text-brand-cream relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gold/5 blur-[120px] rounded-full transform translate-x-1/2" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-8">
            <span ref={title1Ref}>Siap Wujudkan</span> <span className="italic text-brand-gold" ref={title2Ref}>Seserahan Impian?</span>
          </h2>
          <p className="text-brand-cream/70 font-light text-lg mb-12 max-w-2xl mx-auto">
            Ceritakan kebutuhan acara Anda kepada kami. Tim Ini Seserahan siap membantu menyiapkan detail yang serasi, elegan, dan sesuai keinginan.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16 px-4">
            
            <div className="relative" ref={waContainerRef}>
              {/* Pulse Ring */}
              <div ref={waPulseRef} className="absolute inset-0 bg-brand-gold rounded-full z-0 pointer-events-none" />
              <MagneticButton 
                as="a" 
                href="https://wa.me/6281212319159" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto px-8 py-4 bg-brand-gold text-white hover:bg-[#A88D5C] transition-colors rounded-full font-medium tracking-wide flex items-center justify-center gap-3 relative z-10"
              >
                <Phone size={20} />
                Konsultasi via WhatsApp
              </MagneticButton>
            </div>
            
            <MagneticButton 
              as="a" 
              href="https://www.instagram.com/ini.seserahan/" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-8 py-4 bg-transparent border border-brand-cream/30 text-brand-cream hover:bg-brand-cream/10 transition-colors rounded-full font-medium tracking-wide flex items-center justify-center gap-3"
            >
              <Instagram size={20} />
              Kunjungi Instagram
            </MagneticButton>
          </div>

          <div className="inline-flex items-center gap-4 text-brand-cream/60 py-4 px-8 mt-4 border border-brand-cream/10 rounded-full bg-brand-cream/5 backdrop-blur-sm">
            <MapPin size={24} className="text-brand-gold" />
            <div className="text-left">
              <h4 className="font-serif text-brand-cream text-lg">Studio Kami</h4>
              <p className="text-sm font-light">Pejaten Barat, Jakarta Selatan</p>
            </div>
          </div>
        </div>
      </section>
    </SectionWipe>
  );
};

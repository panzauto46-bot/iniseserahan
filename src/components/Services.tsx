import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Gift, Sparkles } from 'lucide-react';
import { ServiceCard } from './ServiceCard';
import { SectionWipe } from './SectionWipe';
import { scrambleText } from '../utils/text';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: 'Seserahan',
    desc: 'Rangkaian seserahan elegan dengan komposisi warna lembut dan detail dekorasi yang disesuaikan dengan tema acara Anda.',
    icon: Gift,
    img: '/instagram/service-1-poster.jpg',
    video: '/instagram/service-1.mp4',
    imgClassName: 'scale-110',
  },
  {
    id: 2,
    title: 'Hantaran',
    desc: 'Pilihan hantaran cantik yang ditata rapi, manis, dan berkelas untuk melengkapi momen lamaran maupun pernikahan.',
    icon: Heart,
    img: '/instagram/service-2-poster.jpg',
    video: '/instagram/service-2.mp4',
    imgClassName: 'scale-110',
  },
  {
    id: 3,
    title: 'Sangjit',
    desc: 'Tata baki sangjit bernuansa oriental modern yang anggun, dirancang agar tampil istimewa di setiap prosesi keluarga.',
    icon: Sparkles,
    img: '/instagram/service-3-poster.jpg',
    video: '/instagram/service-3.mp4',
    imgClassName: 'scale-110',
  },
];

export const Services: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const title1Ref = useRef<HTMLSpanElement>(null);
  const title2Ref = useRef<HTMLSpanElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scramble Title
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 80%',
        onEnter: () => {
          if (title1Ref.current) scrambleText(title1Ref.current, 'Pilihan');
          if (title2Ref.current) scrambleText(title2Ref.current, 'Istimewa');
        },
        once: true
      });

      gsap.from(cardsRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <SectionWipe color="#E6CFC3">
      <section id="koleksi" ref={containerRef} className="py-32 px-6 bg-brand-cream relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl lg:text-6xl text-brand-dark mb-6">
                <span ref={title1Ref}>Pilihan</span> <span className="italic text-brand-gold" ref={title2Ref}>Istimewa</span> Kami
              </h2>
              <p className="text-brand-dark/70 font-light text-lg">
                Setiap layanan kami dirancang untuk menghadirkan tampilan yang anggun, serasi, dan berkesan di momen istimewa Anda.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((srv, index) => {
              return (
                <div key={srv.id} ref={el => cardsRef.current[index] = el}>
                  <ServiceCard
                    title={srv.title}
                    desc={srv.desc}
                    icon={srv.icon}
                    img={srv.img}
                    video={srv.video}
                    imgClassName={srv.imgClassName}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SectionWipe>
  );
};

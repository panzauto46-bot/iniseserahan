import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export const SplitTextTitle: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const letters = containerRef.current?.querySelectorAll('.letter');
    if (!letters || letters.length === 0) return;

    gsap.fromTo(
      letters,
      { y: 100, rotation: 20, opacity: 0 },
      {
        y: 0,
        rotation: 0,
        opacity: 1,
        duration: 1.5,
        stagger: 0.05,
        ease: 'power4.out',
      }
    );
  }, []);

  return (
    <span ref={containerRef} className={`inline-block overflow-hidden ${className || ''}`}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className="letter inline-block will-change-transform"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </span>
      ))}
    </span>
  );
};

export const scrambleText = (element: HTMLElement, originalText: string) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890';
  const duration = 1.2;
  const frameRate = 30;
  const totalFrames = duration * frameRate;

  let frame = 0;

  const update = () => {
    let output = '';

    for (let i = 0; i < originalText.length; i++) {
      if (originalText[i] === ' ') {
        output += ' ';
        continue;
      }

      if (frame >= totalFrames * (i / originalText.length)) {
        output += originalText[i];
      } else {
        output += chars[Math.floor(Math.random() * chars.length)];
      }
    }

    if (frame < totalFrames) {
      element.textContent = output;
      frame++;
    }
  };

  gsap.to({}, {
    duration,
    onUpdate: update,
    onComplete: () => {
      element.textContent = originalText;
    },
    ease: 'none',
  });
};

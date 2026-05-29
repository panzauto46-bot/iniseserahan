import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (!finePointer || prefersReducedMotion) return;

    const xToCursor = gsap.quickTo(cursor, 'x', { duration: 0.12, ease: 'power3' });
    const yToCursor = gsap.quickTo(cursor, 'y', { duration: 0.12, ease: 'power3' });
    const xToFollower = gsap.quickTo(follower, 'x', { duration: 0.45, ease: 'power3' });
    const yToFollower = gsap.quickTo(follower, 'y', { duration: 0.45, ease: 'power3' });

    const highlightIn = () => {
      gsap.to(cursor, { scale: 0.55, opacity: 0.9, duration: 0.24, ease: 'power2.out' });
      gsap.to(follower, {
        scale: 1.7,
        opacity: 1,
        borderColor: 'rgba(194, 168, 120, 0.75)',
        backgroundColor: 'rgba(194, 168, 120, 0.16)',
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const highlightOut = () => {
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.24, ease: 'power2.out' });
      gsap.to(follower, {
        scale: 1,
        opacity: 0.85,
        borderColor: 'rgba(194, 168, 120, 0.5)',
        backgroundColor: 'rgba(194, 168, 120, 0.1)',
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      if (cursor.style.opacity === '0') {
        gsap.to([cursor, follower], { opacity: 1, duration: 0.2 });
      }

      xToCursor(e.clientX);
      yToCursor(e.clientY);
      xToFollower(e.clientX);
      yToFollower(e.clientY);
    };

    const onMouseLeaveWindow = () => {
      gsap.to([cursor, follower], { opacity: 0, duration: 0.2 });
    };

    const onMouseEnterWindow = () => {
      gsap.to([cursor, follower], { opacity: 1, duration: 0.2 });
    };

    const interactiveElements = Array.from(document.querySelectorAll<HTMLElement>('a, button, [data-cursor="interactive"]'));
    interactiveElements.forEach((element) => {
      element.style.cursor = 'none';
      element.addEventListener('mouseenter', highlightIn);
      element.addEventListener('mouseleave', highlightOut);
    });

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeaveWindow);
    window.addEventListener('mouseenter', onMouseEnterWindow);

    gsap.set([cursor, follower], { opacity: 0 });
    gsap.set(follower, { scale: 1 });
    gsap.set(cursor, { scale: 1 });
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeaveWindow);
      window.removeEventListener('mouseenter', onMouseEnterWindow);
      interactiveElements.forEach((element) => {
        element.style.cursor = 'auto';
        element.removeEventListener('mouseenter', highlightIn);
        element.removeEventListener('mouseleave', highlightOut);
      });
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor fixed top-0 left-0 w-2.5 h-2.5 -ml-[5px] -mt-[5px] bg-brand-gold rounded-full pointer-events-none z-[9999] shadow-[0_0_14px_rgba(194,168,120,0.55)]"
      />
      <div
        ref={followerRef}
        className="custom-cursor fixed top-0 left-0 w-9 h-9 -ml-[18px] -mt-[18px] border border-brand-gold/50 bg-brand-gold/10 rounded-full pointer-events-none z-[9998] backdrop-blur-[2px] shadow-[0_0_30px_rgba(194,168,120,0.18)]"
      />
    </>
  );
};

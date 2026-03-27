import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  isLoading: boolean;
}

export default function LoadingScreen({ isLoading }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoading && containerRef.current && barRef.current && textRef.current && nameRef.current) {
      const tl = gsap.timeline();

      tl.to([textRef.current, nameRef.current], {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.in',
      })
        .to(containerRef.current, {
          scaleY: 0,
          transformOrigin: 'top',
          duration: 0.8,
          ease: 'expo.inOut',
        });
    }
  }, [isLoading]);

  useEffect(() => {
    if (barRef.current && isLoading) {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power2.inOut',
        }
      );
    }
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
    >
      <div ref={nameRef} className="text-white text-3xl md:text-5xl font-bold tracking-tight mb-8">
        NAVEEN
      </div>
      <div ref={textRef} className="text-white/50 text-sm tracking-[0.3em] mb-8 font-light">
        LOADING
      </div>
      <div className="w-48 h-[2px] bg-white/10 overflow-hidden">
        <div
          ref={barRef}
          className="h-full bg-[#FF4D00] origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
}

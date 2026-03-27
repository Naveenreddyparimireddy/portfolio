import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const orb = orbRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const tagline = taglineRef.current;
    const scrollHint = scrollHintRef.current;

    if (!section || !orb || !title || !subtitle || !tagline || !scrollHint) return;

    const ctx = gsap.context(() => {
      // Initial animation timeline
      const tl = gsap.timeline({ delay: 2.2 }); // Start after loading screen

      // Orb entrance
      tl.fromTo(
        orb,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: 'expo.out',
        }
      );

      // Title entrance
      tl.fromTo(
        title,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
        },
        '-=1'
      );

      // Subtitle entrance
      tl.fromTo(
        subtitle,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.6'
      );

      // Tagline entrance
      tl.fromTo(
        tagline,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
        },
        '-=0.4'
      );

      // Scroll hint entrance
      tl.fromTo(
        scrollHint,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
        },
        '-=0.2'
      );

      // Orb idle animation
      gsap.to(orb, {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-based animations
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;

          // Fade out elements on scroll
          gsap.to(orb, {
            scale: 1 - progress * 0.5,
            opacity: 1 - progress,
            duration: 0.1,
          });

          gsap.to(title, {
            y: -progress * 100,
            opacity: 1 - progress,
            duration: 0.1,
          });

          gsap.to(subtitle, {
            y: progress * 50,
            opacity: 1 - progress,
            duration: 0.1,
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Mouse follow effect for orb
  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = orb.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / 30;
      const deltaY = (e.clientY - centerY) / 30;

      gsap.to(orb, {
        rotateX: -deltaY,
        rotateY: deltaX,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen bg-[#050505] flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-[#1a1a1a] via-[#050505] to-[#050505] opacity-50" />

      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center">
          {/* Orb */}
          <div
            ref={orbRef}
            className="relative w-40 h-40 md:w-56 md:h-56 mb-10"
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1000px',
            }}
          >
            {/* Outer glow rings */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FF4D00] via-[#ff7a3d] to-[#ffb380] opacity-20 blur-3xl animate-pulse" />
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#FF4D00] via-[#ff7a3d] to-[#ffb380] opacity-30 blur-2xl" />

            {/* Main orb */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FF4D00] via-[#ff6a26] to-[#ff8533] orb-glow">
              {/* Inner highlight */}
              <div className="absolute top-4 left-4 w-1/3 h-1/3 rounded-full bg-white/30 blur-md" />
              {/* Surface texture */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-black/20 via-transparent to-white/10" />
            </div>

            {/* Orbiting particles */}
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
              <div className="absolute -top-2 left-1/2 w-2 h-2 bg-[#FF4D00] rounded-full shadow-lg shadow-[#FF4D00]/50" />
            </div>
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}>
              <div className="absolute top-1/2 -right-2 w-1.5 h-1.5 bg-white/60 rounded-full" />
            </div>
          </div>

          {/* Name */}
          <div ref={titleRef} className="mb-4">
            <h1 className="text-display text-white font-bold tracking-tighter">
              NAVEEN
            </h1>
          </div>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl text-white/80 font-medium mb-4"
          >
            AI & Data Science Specialist
          </p>

          {/* Tagline */}
          <div ref={taglineRef} className="flex flex-wrap justify-center gap-3 mb-12">
            <span className="px-4 py-2 glass rounded-full text-white/70 text-sm">
              Machine Learning
            </span>
            <span className="px-4 py-2 glass rounded-full text-white/70 text-sm">
              Deep Learning
            </span>
            <span className="px-4 py-2 glass rounded-full text-white/70 text-sm">
              Web Development
            </span>
            <span className="px-4 py-2 glass rounded-full text-white/70 text-sm">
              Cloud Technologies
            </span>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-white/40 text-xs tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-4 bg-[#FF4D00] animate-bounce" />
        </div>
      </div>

      {/* CSS animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 0.5;
          }
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle at center, var(--tw-gradient-from) 0%, var(--tw-gradient-via) 50%, var(--tw-gradient-to) 100%);
        }
      `}</style>
    </section>
  );
}

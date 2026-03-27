import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Show nav after scrolling past hero
    ScrollTrigger.create({
      trigger: '#hero',
      start: 'bottom top+=100',
      onEnter: () => setIsVisible(true),
      onLeaveBack: () => setIsVisible(false),
    });

    // Change nav color based on section
    ScrollTrigger.create({
      trigger: '#skills',
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setIsLight(true),
      onLeave: () => setIsLight(false),
      onEnterBack: () => setIsLight(true),
      onLeaveBack: () => setIsLight(false),
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === '#hero' || st.vars.trigger === '#skills') {
          st.kill();
        }
      });
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    gsap.to(nav, {
      y: isVisible ? 0 : -100,
      opacity: isVisible ? 1 : 0,
      duration: 0.4,
      ease: 'power2.out',
    });
  }, [isVisible]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 transition-colors duration-500 ${
        isLight ? 'text-[#050505]' : 'text-white'
      }`}
      style={{ opacity: 0, transform: 'translateY(-100px)' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, '#hero')}
          className="text-xl font-bold tracking-tight"
          data-cursor-hover
        >
          NAVEEN
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              className="text-sm font-medium tracking-wide hover:opacity-70 transition-opacity line-reveal"
              data-cursor-hover
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          onClick={(e) => handleClick(e, '#contact')}
          className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
            isLight
              ? 'bg-[#050505] text-white hover:bg-[#333]'
              : 'bg-white text-[#050505] hover:bg-white/90'
          }`}
          data-cursor-hover
        >
          Let's Talk
        </a>
      </div>
    </nav>
  );
}

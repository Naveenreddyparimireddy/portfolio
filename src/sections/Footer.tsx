import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Heart, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = [
  {
    title: 'Navigation',
    links: [
      { label: 'Home', href: '#hero' },
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#portfolio' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'LinkedIn', href: '#' },
      { label: 'GitHub', href: '#' },
      { label: 'Email', href: 'mailto:naveen@example.com' },
    ],
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const content = contentRef.current;

    if (!footer || !content) return;

    const ctx = gsap.context(() => {
      // Footer reveal animation
      gsap.fromTo(
        content.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#050505] pt-24 pb-8 overflow-hidden"
    >
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div ref={contentRef} className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#hero" className="text-3xl font-bold text-white mb-4 block" data-cursor-hover>
              NAVEEN
            </a>
            <p className="text-white/50 max-w-sm mb-4">
              AI & Data Science Specialist passionate about building innovative 
              solutions with Machine Learning and Deep Learning.
            </p>
            <div className="flex items-center gap-2 text-white/40 text-sm mb-6">
              <MapPin className="w-4 h-4" />
              <span>Göttingen, Germany</span>
            </div>
            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
              data-cursor-hover
            >
              <span className="text-sm">Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

          {/* Links */}
          {footerLinks.map((group, index) => (
            <div key={index}>
              <h4 className="text-white font-medium mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-white/50 hover:text-white transition-colors text-sm"
                      data-cursor-hover
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education quick info */}
        <div className="py-8 border-t border-white/10 border-b mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-white/40 text-sm">Currently Studying</p>
              <p className="text-white font-medium">M.Sc. Applied Computer Science</p>
              <p className="text-white/60 text-sm">Georg-August University Göttingen</p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-white/40 text-sm">Previously</p>
              <p className="text-white font-medium">B.Tech AI & Data Science</p>
              <p className="text-white/60 text-sm">KL University (CGPA: 9.26/10)</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2025 Naveen. All rights reserved.
          </p>
          <p className="text-white/40 text-sm flex items-center gap-1">
            Built with <Heart className="w-4 h-4 text-[#FF4D00]" /> using React & GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}

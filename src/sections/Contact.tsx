import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, ArrowUpRight, Linkedin, Github, BookOpen, Globe, Music, Newspaper } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const interests = [
  {
    name: 'Reading Books',
    description: 'Passionate about reading a wide range of literature, including fictional and non-fictional novels, poetry, and biographies.',
    icon: BookOpen,
  },
  {
    name: 'Current Affairs',
    description: 'Regularly follow national and international news through various media outlets like BBC, The New York Times, and Al Jazeera.',
    icon: Newspaper,
  },
  {
    name: 'Travelling',
    description: 'Enthusiastic solo traveler who enjoys exploring new places and experiencing diverse cultures.',
    icon: Globe,
  },
  {
    name: 'Music',
    description: 'Music enthusiast with a deep appreciation for classic and old songs across various genres.',
    icon: Music,
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const interestsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const interests = interestsRef.current;

    if (!section || !content || !interests) return;

    const ctx = gsap.context(() => {
      // Background color transition back to dark
      gsap.to(section, {
        backgroundColor: '#050505',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
        },
      });

      // Content reveal
      gsap.fromTo(
        content.children,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 80%',
          },
        }
      );

      // Interests animation
      const interestCards = interests.querySelectorAll('.interest-card');
      gsap.fromTo(
        interestCards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: interests,
            start: 'top 85%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: '#F2F2F2' }}
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF4D00]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF4D00]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Contact Section */}
        <div ref={contentRef} className="text-center mb-24">
          {/* Label */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-[#FF4D00]" />
            <span className="text-[#FF4D00] text-sm tracking-[0.3em] uppercase font-medium">
              Get In Touch
            </span>
            <div className="w-12 h-px bg-[#FF4D00]" />
          </div>

          {/* Main heading */}
          <h2 className="text-display text-white font-bold mb-8">
            LET'S CONNECT
          </h2>

          {/* Subtext */}
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12">
            Interested in collaborating on innovative AI and Machine Learning projects? 
            I'm always open to discussing new opportunities and contributing to diverse teams.
          </p>

          {/* Email CTA */}
          <a
            href="mailto:naveen@example.com"
            className="inline-flex items-center gap-4 px-10 py-5 bg-[#FF4D00] text-white rounded-full font-medium text-lg hover:bg-[#ff6a26] transition-all duration-300 hover:shadow-lg hover:shadow-[#FF4D00]/30 mb-8"
            data-cursor-hover
          >
            <Mail className="w-6 h-6" />
            <span>Get in Touch</span>
            <ArrowUpRight className="w-6 h-6" />
          </a>

          {/* Location info */}
          <p className="text-white/40 text-sm mb-12">
            Currently based in Göttingen, Germany
          </p>

          {/* Social links */}
          <div className="flex items-center justify-center gap-6">
            <a
              href="#"
              className="w-14 h-14 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
              data-cursor-hover
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-14 h-14 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
              data-cursor-hover
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-14 h-14 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
              data-cursor-hover
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Interests Section */}
        <div ref={interestsRef}>
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-12 h-px bg-[#FF4D00]" />
            <span className="text-[#FF4D00] text-sm tracking-[0.3em] uppercase font-medium">
              Beyond Coding
            </span>
            <div className="w-12 h-px bg-[#FF4D00]" />
          </div>

          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Personal Interests
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest, index) => (
              <div
                key={index}
                className="interest-card glass p-6 rounded-2xl border border-white/10 hover:border-[#FF4D00]/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FF4D00]/10 flex items-center justify-center mb-4 group-hover:bg-[#FF4D00]/20 transition-colors">
                  <interest.icon className="w-6 h-6 text-[#FF4D00]" />
                </div>
                <h4 className="text-white font-semibold mb-2">{interest.name}</h4>
                <p className="text-white/50 text-sm leading-relaxed">
                  {interest.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

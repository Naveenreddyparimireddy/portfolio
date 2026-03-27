import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    school: 'Georg-August University Göttingen',
    location: 'Germany',
    degree: "Master's in Applied Computer Science",
    period: 'October 2025 - Present',
    icon: GraduationCap,
  },
  {
    school: 'KL University Guntur',
    location: 'India',
    degree: 'B.Tech in AI and Data Science',
    period: 'September 2021 - May 2025',
    details: 'CGPA: 9.26/10',
    icon: GraduationCap,
  },
];

const certifications = [
  'TensorFlow Developer Certificate',
  'Google Associate Cloud Engineer',
  'IBM Certified Python',
  'Wipro Java Full Stack',
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const certsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const label = labelRef.current;
    const heading = headingRef.current;
    const body = bodyRef.current;
    const education = educationRef.current;
    const certs = certsRef.current;

    if (!section || !label || !heading || !body || !education || !certs) return;

    const ctx = gsap.context(() => {
      // Create scroll-triggered animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'center center',
          scrub: 1,
        },
      });

      // Label fade in
      tl.fromTo(
        label,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0
      );

      // Heading slide up
      tl.fromTo(
        heading,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
        0.1
      );

      // Body text fade in
      tl.fromTo(
        body,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        0.3
      );

      // Education cards stagger
      const eduCards = education.querySelectorAll('.edu-card');
      tl.fromTo(
        eduCards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.15,
          ease: 'power2.out',
        },
        0.4
      );

      // Certifications
      tl.fromTo(
        certs,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0.6
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen bg-[#050505] py-32 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#FF4D00]/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF4D00]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16">
          {/* Section label */}
          <div ref={labelRef} className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#FF4D00]" />
            <span className="text-[#FF4D00] text-sm tracking-[0.3em] uppercase font-medium">
              About Me
            </span>
          </div>

          {/* Heading */}
          <h2
            ref={headingRef}
            className="text-headline text-white font-bold mb-6"
          >
            PASSIONATE ABOUT
            <br />
            <span className="gradient-text">AI & INNOVATION</span>
          </h2>

          {/* Body text */}
          <p
            ref={bodyRef}
            className="text-lg text-white/60 leading-relaxed max-w-3xl"
          >
            Motivated, reliable, and structured individual with strong analytical and problem-solving 
            skills. Currently pursuing Master's in Applied Computer Science at the University of Göttingen, 
            with a B.Tech in Artificial Intelligence and Data Science (CGPA: 9.26/10). Skilled in Python, 
            PyTorch, web development, data science, machine learning, and data structures & algorithms, 
            with additional knowledge in cloud technologies and distributed systems. Interested in 
            contributing to innovative projects and continuously developing technical expertise.
          </p>
        </div>

        {/* Education Section */}
        <div ref={educationRef} className="mb-16">
          <h3 className="text-xl font-semibold text-white mb-8 flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[#FF4D00]" />
            Education
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="edu-card glass p-6 rounded-2xl border border-white/10 hover:border-[#FF4D00]/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FF4D00]/10 flex items-center justify-center flex-shrink-0">
                    <edu.icon className="w-6 h-6 text-[#FF4D00]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{edu.school}</h4>
                    <p className="text-white/50 text-sm mb-1">{edu.location}</p>
                    <p className="text-[#FF4D00] text-sm font-medium mb-1">{edu.degree}</p>
                    <p className="text-white/40 text-sm">{edu.period}</p>
                    {edu.details && (
                      <p className="text-white/60 text-sm mt-2">{edu.details}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div ref={certsRef}>
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
            <Award className="w-5 h-5 text-[#FF4D00]" />
            Certifications
          </h3>
          
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert, index) => (
              <span
                key={index}
                className="px-4 py-2 glass rounded-full text-white/80 text-sm border border-white/10 hover:border-[#FF4D00]/50 transition-colors"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Key Courses */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Key Coursework</h3>
          <div className="flex flex-wrap gap-2">
            {[
              'Python', 'Data Structures & Algorithms', 'Machine Learning', 'Deep Learning',
              'TensorFlow', 'PyTorch', 'Java', 'SQL', 'DBMS', 'Operating Systems',
              'HTML/CSS', 'Artificial Intelligence', 'NLP'
            ].map((course, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-white/5 rounded-lg text-white/50 text-xs"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

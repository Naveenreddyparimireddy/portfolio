import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Brain, Globe, Database, Cloud, Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    name: 'Programming',
    icon: Code,
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
    level: 90,
  },
  {
    name: 'AI & Machine Learning',
    icon: Brain,
    skills: ['TensorFlow', 'PyTorch', 'Deep Learning', 'NLP', 'Computer Vision'],
    level: 85,
  },
  {
    name: 'Web Development',
    icon: Globe,
    skills: ['HTML/CSS', 'React', 'REST APIs', 'PHP'],
    level: 80,
  },
  {
    name: 'Data Science',
    icon: Database,
    skills: ['Data Analysis', 'Pandas', 'NumPy', 'Data Visualization'],
    level: 85,
  },
  {
    name: 'Cloud & DevOps',
    icon: Cloud,
    skills: ['Google Cloud Platform', 'Distributed Systems', 'Cloud Architecture'],
    level: 75,
  },
  {
    name: 'Tools & Others',
    icon: Terminal,
    skills: ['Git', 'MS Office', 'DBMS', 'Operating Systems'],
    level: 85,
  },
];

const softSkills = [
  'Analytical Thinking',
  'Teamwork',
  'Problem Solving',
  'Time Management',
  'Presentation Skills',
  'Report Writing',
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const softSkillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const skills = skillsRef.current;
    const softSkills = softSkillsRef.current;

    if (!section || !heading || !skills || !softSkills) return;

    const ctx = gsap.context(() => {
      // Background color transition
      gsap.to(section, {
        backgroundColor: '#F2F2F2',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
        },
      });

      // Heading animation
      gsap.fromTo(
        heading,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 85%',
          },
        }
      );

      // Skill cards stagger
      const cards = skills.querySelectorAll('.skill-category');
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: skills,
            start: 'top 80%',
          },
        }
      );

      // Progress bars animation
      const progressBars = skills.querySelectorAll('.progress-bar');
      progressBars.forEach((bar) => {
        const level = parseInt(bar.getAttribute('data-level') || '80');
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: level / 100,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
            },
          }
        );
      });

      // Soft skills animation
      gsap.fromTo(
        softSkills,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: softSkills,
            start: 'top 85%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-32 overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: '#050505' }}
    >
      {/* Heading */}
      <div ref={headingRef} className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-px bg-[#FF4D00]" />
          <span className="text-[#FF4D00] text-sm tracking-[0.3em] uppercase font-medium">
            Expertise
          </span>
        </div>
        <h2 className="text-headline text-[#050505] font-bold">
          SKILLS &
          <br />
          CAPABILITIES
        </h2>
      </div>

      {/* Skills Grid */}
      <div
        ref={skillsRef}
        className="max-w-7xl mx-auto px-6 md:px-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="skill-category glass bg-white/50 p-6 rounded-2xl border border-[#050505]/10 hover:shadow-lg hover:shadow-[#FF4D00]/10 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#FF4D00]/10 flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-[#FF4D00]" />
                </div>
                <h3 className="text-lg font-semibold text-[#050505]">
                  {category.name}
                </h3>
              </div>
              
              {/* Skills list */}
              <div className="flex flex-wrap gap-2 mb-4">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-[#050505]/5 rounded-lg text-[#050505]/70 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              
              {/* Progress bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-[#050505]/10 rounded-full overflow-hidden">
                  <div
                    className="progress-bar h-full bg-[#FF4D00] rounded-full origin-left"
                    data-level={category.level}
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
                <span className="text-[#FF4D00] font-semibold text-sm">
                  {category.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Soft Skills */}
      <div ref={softSkillsRef} className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
        <h3 className="text-xl font-semibold text-[#050505] mb-6">Soft Skills</h3>
        <div className="flex flex-wrap gap-3">
          {softSkills.map((skill, index) => (
            <span
              key={index}
              className="px-5 py-2 bg-[#050505] text-white rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12">
        <h3 className="text-xl font-semibold text-[#050505] mb-6">Languages</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { lang: 'English', level: 'Professional' },
            { lang: 'German', level: 'Basic' },
            { lang: 'Telugu', level: 'Native' },
            { lang: 'Hindi', level: 'Communication' },
          ].map((item, index) => (
            <div
              key={index}
              className="glass bg-white/50 p-4 rounded-xl border border-[#050505]/10"
            >
              <p className="font-semibold text-[#050505]">{item.lang}</p>
              <p className="text-sm text-[#050505]/60">{item.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

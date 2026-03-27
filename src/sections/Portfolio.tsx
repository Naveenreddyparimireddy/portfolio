import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mic, Brain, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    name: 'Voice Recognition System',
    subtitle: 'NLP & Deep Learning Project',
    description: 'Converts spoken language into text and commands using advanced algorithms and natural language processing (NLP). Features high accuracy, multi-language support, real-time processing, and noise cancellation capabilities.',
    image: '/project-voice.jpg',
    tags: ['Python', 'NLP', 'DNN', 'Transformers', 'Machine Learning'],
    skills: ['Time Management', 'Teamwork', 'Presentation', 'Report Writing'],
    achievement: 'Best Showcase Project Award - KL University',
    icon: Mic,
    link: '#',
  },
  {
    id: 2,
    name: 'RCNN Object Detection',
    subtitle: 'Computer Vision with PyTorch',
    description: 'Region-based Convolutional Neural Network for efficient object detection within images. Leverages region proposals and CNNs with VGG16 architecture, optimized using SGD for effective parameter updates and model convergence.',
    image: '/project-rcnn.jpg',
    tags: ['PyTorch', 'VGG16', 'SGD', 'Computer Vision', 'Deep Learning'],
    skills: ['Presentation Skills', 'Teamwork', 'Logical Thinking'],
    icon: Brain,
    link: '#',
  },
];

const achievements = [
  {
    year: '2023',
    title: 'Best Showcase Project Award',
    description: 'Voice Recognition System - KL University Department Event',
    icon: Award,
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const achievementsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const projectsContainer = projectsRef.current;
    const achievementsContainer = achievementsRef.current;

    if (!section || !heading || !projectsContainer || !achievementsContainer) return;

    const ctx = gsap.context(() => {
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

      // Project cards stagger animation
      const cards = projectsContainer.querySelectorAll('.project-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            y: 100,
            opacity: 0,
            clipPath: 'inset(100% 0 0 0)',
          },
          {
            y: 0,
            opacity: 1,
            clipPath: 'inset(0% 0 0 0)',
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
          }
        );
      });

      // Achievements animation
      gsap.fromTo(
        achievementsContainer,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: achievementsContainer,
            start: 'top 85%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative py-32 bg-[#F2F2F2] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#050505] to-transparent opacity-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div ref={headingRef} className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#FF4D00]" />
            <span className="text-[#FF4D00] text-sm tracking-[0.3em] uppercase font-medium">
              University Projects
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-headline text-[#050505] font-bold">
              FEATURED
              <br />
              PROJECTS
            </h2>
            <p className="text-[#050505]/60 max-w-md text-lg">
              Academic projects showcasing expertise in AI, Machine Learning, 
              and Deep Learning with real-world applications.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div ref={projectsRef} className="space-y-24">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card group relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden rounded-2xl ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#050505] to-[#1a1a1a] flex items-center justify-center">
                  <project.icon className="w-32 h-32 text-[#FF4D00]/30" />
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Project number */}
                <div className="absolute top-6 left-6 glass px-4 py-2 rounded-full">
                  <span className="text-white text-sm font-medium">
                    0{project.id}
                  </span>
                </div>

                {/* Achievement badge */}
                {project.achievement && (
                  <div className="absolute bottom-6 left-6 glass px-4 py-2 rounded-full flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#FF4D00]" />
                    <span className="text-white text-xs font-medium">
                      {project.achievement}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-medium text-[#050505]/60 bg-[#050505]/5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-[#050505] mb-2">
                    {project.name}
                  </h3>
                  <p className="text-lg text-[#050505]/60">{project.subtitle}</p>
                </div>

                {/* Description */}
                <p className="text-[#050505]/70 leading-relaxed max-w-md">
                  {project.description}
                </p>

                {/* Skills gained */}
                <div>
                  <p className="text-sm text-[#050505]/50 mb-2">Skills Developed:</p>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 text-xs text-[#FF4D00] bg-[#FF4D00]/10 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-[#050505] font-medium group/link"
                  data-cursor-hover
                >
                  <span className="line-reveal">View Project Details</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div ref={achievementsRef} className="mt-24 pt-16 border-t border-[#050505]/10">
          <h3 className="text-2xl font-bold text-[#050505] mb-8">Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="glass bg-white/50 p-6 rounded-2xl border border-[#050505]/10 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FF4D00]/10 flex items-center justify-center flex-shrink-0">
                  <achievement.icon className="w-6 h-6 text-[#FF4D00]" />
                </div>
                <div>
                  <span className="text-[#FF4D00] text-sm font-medium">{achievement.year}</span>
                  <h4 className="text-lg font-semibold text-[#050505] mt-1">
                    {achievement.title}
                  </h4>
                  <p className="text-[#050505]/60 text-sm mt-1">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

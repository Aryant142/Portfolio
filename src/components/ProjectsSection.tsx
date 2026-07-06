import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LiveProjectButton } from './shared/LiveProjectButton';
import { FadeIn } from './shared/FadeIn';

const projects = [
  {
    num: "01",
    name: "Self-Healing API Ecosystem",
    category: "AI / Backend Project",
    liveUrl: "https://github.com/Aryant142/Self-healing-API-ecosystem",
    img1: "/self_healing_main.png",
    img2: "/self_healing_main.png",
    img3: "/self_healing_main.png"
  },
  {
    num: "02",
    name: "CodeProof AI Platform",
    category: "Machine Learning / Analysis",
    liveUrl: "https://github.com/Aryant142/codeproof-AI-with-specmatic",
    img1: "/codeproof_main.png",
    img2: "/codeproof_main.png",
    img3: "/codeproof_main.png"
  },
  {
    num: "03",
    name: "Decentral-Vote System",
    category: "Web3 / Blockchain Platform",
    liveUrl: "https://github.com/Aryant142/Decentral-Vote",
    img1: "/decentral_vote_main.png",
    img2: "/decentral_vote_main.png",
    img3: "/decentral_vote_main.png"
  }
];

export const ProjectsSection: React.FC = () => {
  return (
    <section 
      id="projects" 
      className="relative bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-24 pb-32 -mt-10 sm:-mt-12 md:-mt-14 z-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        
        {/* Title */}
        <FadeIn delay={0} y={40}>
          <h2 
            className="hero-heading font-black uppercase text-center mb-16 sm:mb-20 select-none"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            Project
          </h2>
        </FadeIn>

        {/* Project Cards Stack */}
        <div className="relative flex flex-col items-center w-full gap-24">
          {projects.map((project, idx) => {
            const totalCards = projects.length;
            const targetScale = 1 - (totalCards - 1 - idx) * 0.03;
            const topOffset = idx * 28;

            return (
              <ProjectCard 
                key={project.num}
                project={project}
                index={idx}
                targetScale={targetScale}
                topOffset={topOffset}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
  targetScale: number;
  topOffset: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, targetScale, topOffset }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of this project card's container block to trigger scale stack down
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div 
      ref={containerRef}
      className="sticky w-full h-[80vh] sm:h-[85vh] flex justify-center items-start"
      style={{ top: `${topOffset + 96}px`, zIndex: index + 10 }}
    >
      <motion.div 
        style={{ scale }}
        className="w-full h-full bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[30px] sm:rounded-[45px] md:rounded-[60px] p-5 sm:p-7 md:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
      >
        {/* Top Row: Details & CTA */}
        <div className="flex justify-between items-center w-full gap-4 border-b border-[#D7E2EA]/15 pb-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <span 
              className="font-black text-[#D7E2EA] select-none"
              style={{ fontSize: "clamp(2rem, 6vw, 5.5rem)" }}
            >
              {project.num}
            </span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/50 font-medium">
                {project.category}
              </span>
              <h3 
                className="font-semibold text-[#D7E2EA] uppercase leading-tight"
                style={{ fontSize: "clamp(1rem, 2.5vw, 2.2rem)" }}
              >
                {project.name}
              </h3>
            </div>
          </div>
          
          <LiveProjectButton href={project.liveUrl} className="flex-shrink-0" />
        </div>

        {/* Bottom Row: 2-Column Image Layout */}
        <div className="flex-1 flex gap-4 mt-6 overflow-hidden min-h-0">
          
          {/* Left Column (40% width) - 2 stacked images */}
          <div className="w-[40%] flex flex-col gap-4">
            <div 
              className="w-full rounded-[20px] sm:rounded-[35px] md:rounded-[45px] overflow-hidden border border-[#D7E2EA]/10"
              style={{ height: "clamp(130px, 16vw, 230px)" }}
            >
              <img 
                src={project.img1} 
                alt="Detail view 1" 
                className="w-full h-full object-cover object-left-top scale-[1.2] hover:scale-[1.3] transition-transform duration-500" 
              />
            </div>
            <div 
              className="w-full flex-1 rounded-[20px] sm:rounded-[35px] md:rounded-[45px] overflow-hidden border border-[#D7E2EA]/10"
              style={{ height: "clamp(160px, 22vw, 340px)" }}
            >
              <img 
                src={project.img2} 
                alt="Detail view 2" 
                className="w-full h-full object-cover object-right-bottom scale-[1.2] hover:scale-[1.3] transition-transform duration-500" 
              />
            </div>
          </div>

          {/* Right Column (60% width) - 1 tall image */}
          <div className="w-[60%] h-full rounded-[20px] sm:rounded-[35px] md:rounded-[45px] overflow-hidden border border-[#D7E2EA]/10">
            <img 
              src={project.img3} 
              alt="Main project preview" 
              className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500" 
            />
          </div>

        </div>

      </motion.div>
    </div>
  );
};

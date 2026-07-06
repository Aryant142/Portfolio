import React from 'react';
import { ContactButton } from './shared/ContactButton';
import { FadeIn } from './shared/FadeIn';

export const HeroSection: React.FC = () => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex flex-col justify-between overflow-x-clip bg-[#0C0C0C]">
      
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 z-30">
        <div className="flex justify-between w-full">
          <button 
            onClick={() => handleScroll('about')} 
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
          >
            About
          </button>
          <button 
            onClick={() => handleScroll('services')} 
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
          >
            Services
          </button>
          <button 
            onClick={() => handleScroll('projects')} 
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
          >
            Projects
          </button>
          <button 
            onClick={() => handleScroll('research')} 
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
          >
            Research
          </button>
          <button 
            onClick={() => handleScroll('about')} // Scrolls to about section's contact button
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
          >
            Contact
          </button>
        </div>
      </FadeIn>

      {/* Hero Heading Container */}
      <div className="flex-1 flex flex-col justify-start pt-[5vh] sm:pt-[8vh] z-20 pointer-events-none">
        <div className="overflow-hidden w-full select-none">
          <FadeIn delay={0.15} y={40} className="w-full text-center">
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap text-[11vw] sm:text-[11.5vw] md:text-[12vw] lg:text-[13vw] mt-6 sm:mt-4 md:-mt-5">
              Hi, i&apos;m aryan
            </h1>
          </FadeIn>
        </div>
      </div>


      {/* Bottom Bar */}
      <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 z-20">
        <FadeIn delay={0.35} y={20}>
          <p 
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            an ai/ml engineer driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton 
            onClick={() => {
              window.location.href = "mailto:aryant214@gmail.com";
            }} 
          />
        </FadeIn>
      </div>

    </section>
  );
};

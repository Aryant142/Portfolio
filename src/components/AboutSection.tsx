import React from 'react';
import { FadeIn } from './shared/FadeIn';
import { AnimatedText } from './shared/AnimatedText';
import { ContactButton } from './shared/ContactButton';

export const AboutSection: React.FC = () => {
  return (
    <section 
      id="about" 
      className="relative min-h-screen flex flex-col justify-center items-center px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C] overflow-hidden"
    >
      
      {/* Absolute Decorative 3D Images */}
      {/* Top Left - Moon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 select-none pointer-events-none">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" 
            alt="3D Moon"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom Left - 3D shape */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0 select-none pointer-events-none">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" 
            alt="3D object"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Top Right - Lego */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 select-none pointer-events-none">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" 
            alt="3D Lego"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom Right - 3D group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0 select-none pointer-events-none">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" 
            alt="3D Group"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Content wrapper */}
      <div className="flex flex-col items-center justify-center z-10 w-full max-w-4xl text-center">
        
        {/* Title */}
        <FadeIn delay={0} y={40}>
          <h2 
            className="hero-heading font-black uppercase leading-none tracking-tight mb-10 sm:mb-14 md:mb-16 select-none"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Animated paragraph */}
        <div className="mb-16 sm:mb-20 md:mb-24 px-4" style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}>
          <AnimatedText 
            text="With a strong focus on Artificial Intelligence and Machine Learning, i focus on deep learning, computer vision, and building reliable, contract-driven API ecosystems. I truly enjoy designing systems that learn, adapt, and help businesses present their best tech. Let's build something incredible together!"
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[560px] mx-auto"
          />
        </div>

        {/* Contact CTA */}
        <FadeIn delay={0.2} y={30}>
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

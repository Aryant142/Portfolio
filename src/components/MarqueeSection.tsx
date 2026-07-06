import React, { useState, useEffect, useRef } from 'react';

const gifs = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif"
];

// Row 1: first 11 images
const row1Gifs = gifs.slice(0, 11);
// Row 2: remaining 10 images
const row2Gifs = gifs.slice(11);

// Triple arrays for seamless scrolling illusion
const row1Tripled = [...row1Gifs, ...row1Gifs, ...row1Gifs];
const row2Tripled = [...row2Gifs, ...row2Gifs, ...row2Gifs];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      
      // Calculate offset based on scroll position relative to section entry
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setScrollOffset(offset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial call
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const translateRow1 = scrollOffset - 200;
  const translateRow2 = -(scrollOffset - 200);

  return (
    <section 
      ref={sectionRef} 
      className="relative bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        
        {/* Row 1 - Moves Right */}
        <div className="w-full overflow-hidden">
          <div 
            className="flex gap-3 will-change-transform"
            style={{ 
              transform: `translate3d(${translateRow1}px, 0, 0)`,
              transition: 'transform 0.05s linear'
            }}
          >
            {row1Tripled.map((url, i) => (
              <img 
                key={`r1-${i}`}
                src={url}
                alt="Marquee item" 
                loading="lazy"
                className="w-[280px] h-[180px] sm:w-[350px] sm:h-[220px] md:w-[420px] md:h-[270px] rounded-2xl object-cover flex-shrink-0"
              />
            ))}
          </div>
        </div>

        {/* Row 2 - Moves Left */}
        <div className="w-full overflow-hidden">
          <div 
            className="flex gap-3 will-change-transform"
            style={{ 
              transform: `translate3d(${translateRow2}px, 0, 0)`,
              transition: 'transform 0.05s linear'
            }}
          >
            {row2Tripled.map((url, i) => (
              <img 
                key={`r2-${i}`}
                src={url}
                alt="Marquee item" 
                loading="lazy"
                className="w-[280px] h-[180px] sm:w-[350px] sm:h-[220px] md:w-[420px] md:h-[270px] rounded-2xl object-cover flex-shrink-0"
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

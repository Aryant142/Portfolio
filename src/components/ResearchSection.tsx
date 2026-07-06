import React from 'react';
import { FadeIn } from './shared/FadeIn';
import { BookOpen, ArrowUpRight } from 'lucide-react';

const publications = [
  {
    title: "Deep learning models for Otitis Media classification",
    status: "Under Review, 2025",
    description: "Developed and evaluated deep convolutional neural networks to classify Otitis Media automatically from otoscopic images, helping in early diagnostic detection.",
    highlights: [
      "Achieved up to 99% accuracy and an F1-score of 0.99",
      "Utilized transfer learning with CNN and ResNet50 architectures"
    ]
  },
  {
    title: "Unsupervised Anomaly Detection Model for Reducing Clinical Alarm Fatigue in ICUs",
    status: "Under Review, 2025",
    description: "Engineered an unsupervised anomaly detection framework targeting false clinical alarms in intensive care units to improve monitoring response times.",
    highlights: [
      "Reduced false alarm rates significantly from 83% to 43%",
      "Improved patient monitoring efficiency and decreased sensory overload for clinicians"
    ]
  }
];

export const ResearchSection: React.FC = () => {
  return (
    <section 
      id="research" 
      className="relative bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 border-t border-[#D7E2EA]/10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Title */}
        <FadeIn delay={0} y={40}>
          <h2 
            className="hero-heading font-black uppercase text-center mb-16 sm:mb-20 select-none"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            Research
          </h2>
        </FadeIn>

        {/* Publications Grid/List */}
        <div className="flex flex-col gap-10">
          {publications.map((pub, i) => (
            <FadeIn 
              key={i} 
              delay={i * 0.15} 
              y={30}
              className="group relative bg-[#121212]/50 hover:bg-[#161616] border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 transition-all duration-300 rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col gap-4 shadow-xl"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#D7E2EA]/5 text-[#D7E2EA]">
                    <BookOpen size={24} />
                  </div>
                  <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/50 font-medium">
                    {pub.status}
                  </span>
                </div>
                
                <ArrowUpRight className="text-[#D7E2EA]/30 group-hover:text-[#D7E2EA] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" size={20} />
              </div>

              <h3 
                className="font-semibold text-[#D7E2EA] uppercase leading-tight mt-2"
                style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)" }}
              >
                {pub.title}
              </h3>

              <p 
                className="font-light text-[#D7E2EA]/70 leading-relaxed max-w-3xl"
                style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.15rem)" }}
              >
                {pub.description}
              </p>

              {/* Highlights */}
              <div className="flex flex-col gap-2 mt-4 border-t border-[#D7E2EA]/10 pt-4">
                {pub.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-[#D7E2EA]/90">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D7E2EA] flex-shrink-0" />
                    <span 
                      className="font-medium"
                      style={{ fontSize: "clamp(0.85rem, 1.5vw, 1.05rem)" }}
                    >
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>

            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { FadeIn } from './shared/FadeIn';

const services = [
  {
    num: "01",
    name: "AI & Machine Learning",
    desc: "Developing custom neural networks, classifiers, and predictive models using TensorFlow, PyTorch, and Scikit-Learn to solve complex classification and regression tasks."
  },
  {
    num: "02",
    name: "Computer Vision",
    desc: "Building advanced image processing, segmentations (U-Net, FCN), and feature extraction pipelines using OpenCV for applications in healthcare diagnostics and pattern analysis."
  },
  {
    num: "03",
    name: "API Reliability & Testing",
    desc: "Engineering robust backend architectures and automating contract testing using Specmatic, service virtualization, and backward compatibility validations."
  },
  {
    num: "04",
    name: "Data Analytics & BI",
    desc: "Transforming raw databases into visual storyboards and business insights using Power BI, SQL, Excel, and advanced ETL processing patterns."
  },
  {
    num: "05",
    name: "Full-Stack AI Apps",
    desc: "Designing and building modern, responsive, and performance-optimized web applications utilizing React.js, TypeScript, and FastAPI integrations."
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section 
      id="services" 
      className="relative bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 text-[#0C0C0C]"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Title */}
        <FadeIn delay={0} y={40}>
          <h2 
            className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28 tracking-tight text-[#0C0C0C] select-none"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            Services
          </h2>
        </FadeIn>

        {/* Services List */}
        <div className="flex flex-col border-t border-[#0C0C0C]/15">
          {services.map((service, i) => (
            <FadeIn 
              key={service.num} 
              delay={i * 0.1} 
              y={30}
              className="flex items-center gap-6 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15"
            >
              
              {/* Number */}
              <div 
                className="font-black text-[#0C0C0C] select-none min-w-[70px] sm:min-w-[110px] md:min-w-[150px]"
                style={{ fontSize: "clamp(2rem, 8vw, 110px)" }}
              >
                {service.num}
              </div>

              {/* Stacked Details */}
              <div className="flex flex-col flex-1 gap-2">
                <h3 
                  className="font-semibold uppercase text-[#0C0C0C]"
                  style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
                >
                  {service.name}
                </h3>
                <p 
                  className="font-light leading-relaxed text-[#0C0C0C]/70 max-w-2xl"
                  style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}
                >
                  {service.desc}
                </p>
              </div>

            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};

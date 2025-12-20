'use client';

import React, { useState, useEffect } from 'react';
import { Download, ExternalLink, Smartphone, Code2, Database, GitBranch } from 'lucide-react';
import Image from 'next/image';
import { PortfolioData } from '../../types/portfolio';
import { getTechIcon } from '../../utils/techIcons';

const Hero = ({ portfolioData }: { portfolioData: PortfolioData }) => {
  const [particles, setParticles] = useState<Array<{id: number, left: string, top: string, delay: string, duration: string}>>([]);

  useEffect(() => {
    // Generate particles only on client side to avoid hydration mismatch
    const generatedParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      duration: `${2 + Math.random() * 2}s`
    }));
    setParticles(generatedParticles);
  }, []);

  const iconMap: { [key: string]: React.ComponentType<{ size: number }> } = {
    Smartphone,
    Code2,
    Database,
    GitBranch
  };

  if (!portfolioData) return null;

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center pt-24 px-4 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] -z-10 animate-pulse delay-1000" />

      {/* Floating particles effect - Only render on client */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Profile Image Column (Mobile: Top, Desktop: Right) - Moved for visual balance */}
          <div className="order-1 lg:order-2 flex justify-center relative">
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
              
              {/* Image Container */}
              <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                <Image
                  src="/Me.png"
                  alt="Yanuar Tri Laksono"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Decorative Ring */}
              <div className="absolute -inset-0.5 rounded-full border border-white/20 scale-110 opacity-50" />
            </div>
          </div>

          {/* Text Content Column */}
          <div className="order-2 lg:order-1 flex-1 text-center lg:text-left">
            <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm animate-fadeIn">
              <span className="text-white font-medium tracking-wide text-sm">Welcome to my portfolio</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              Hi, I&apos;m <br className="hidden lg:block" />
              <span className="text-white">
                {portfolioData.profile.name}
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              {portfolioData.profile.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <a
                href="#projects"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 group"
              >
                View My Work
                <ExternalLink size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href={`mailto:${portfolioData.profile.email}`}
                className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 group"
              >
                <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                Download CV
              </a>
            </div>

            {/* Technology Stack */}
            <div className="border-t border-white/5 pt-8">
              <p className="text-sm text-gray-500 mb-4 font-medium uppercase tracking-wider">Tech Stack</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                {portfolioData.technologies.map((tech: any) => {
                  const IconComponent = iconMap[tech.icon] || Smartphone;
                  const logoUrl = getTechIcon(tech.name);
                  
                  return (
                    <span
                      key={tech.name}
                      className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all duration-300 hover:translate-y-[-2px]"
                      title={tech.name}
                    >
                      {logoUrl ? (
                        <div className="w-5 h-5 relative filter grayscale group-hover:grayscale-0 transition-all duration-300">
                          <img src={logoUrl} alt={tech.name} className="w-full h-full object-contain" />
                        </div>
                      ) : (
                        <IconComponent size={18} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                      )}
                      <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
                        {tech.name}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}

      </div>
    </section>
  );
};

export default Hero;
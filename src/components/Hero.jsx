import React from 'react';
import Reveal from './Reveal';
import { ExternalLinkIcon } from './Icons';
import defaultResumePdf from '../../assets/Akash_Garagad_Resume.pdf';

const Hero = ({ setHovered, scrollTo, profile, brand }) => {
  const badge = brand?.heroBadge || 'Available for new opportunities';
  const titleLine1 = brand?.heroTitleLine1 || 'Technical Support';
  const titleLine2 = brand?.heroTitleLine2 || profile?.headline || 'Engineer L1.';
  const summary =
    brand?.heroSummary ||
    'BCA Graduate & IT Technical Support Engineer with 6+ months of hands-on experience in IT support, hardware and software troubleshooting, networking, and IT infrastructure management.';
  const resumeHref = profile?.resume_url || defaultResumePdf;

  return (
    <section
      id="home"
      className="w-full min-h-screen flex flex-col justify-center px-6 md:px-12 pt-24 pb-12 max-w-7xl mx-auto relative"
    >
      <div className="flex flex-col items-start justify-center flex-1 w-full">
        <Reveal delay={100}>
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-medium tracking-widest uppercase text-zinc-300">
            <span className="relative inline-flex h-2 w-2 mr-2 align-middle">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            {badge}
          </div>
        </Reveal>

        <Reveal delay={250}>
          <h1 className="text-5xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter leading-[0.92] mb-6">
            {titleLine1}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-400 to-zinc-600">
              {titleLine2}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={400}>
          <p className="max-w-2xl text-lg md:text-2xl text-zinc-400 font-light leading-relaxed mb-12">
            {summary}
          </p>
        </Reveal>

        <Reveal delay={550}>
          <div className="flex flex-wrap gap-4 sm:gap-6 items-center">
            <button
              onMouseEnter={() => setHovered?.(true)}
              onMouseLeave={() => setHovered?.(false)}
              onClick={() => scrollTo('projects')}
              className="relative px-8 py-4 bg-white text-black rounded-full font-bold tracking-wide overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <ExternalLinkIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <div className="absolute inset-0 bg-zinc-300 transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"></div>
            </button>

            <button
              onMouseEnter={() => setHovered?.(true)}
              onMouseLeave={() => setHovered?.(false)}
              onClick={() => scrollTo('contact')}
              className="relative px-8 py-4 bg-transparent text-white border border-white/20 rounded-full font-bold tracking-wide overflow-hidden group hover:border-white/50 transition-colors duration-300"
            >
              Contact Me
            </button>

            {resumeHref && (
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHovered?.(true)}
                onMouseLeave={() => setHovered?.(false)}
                className="px-6 py-4 text-sm uppercase tracking-widest text-zinc-400 hover:text-white transition-colors font-semibold"
              >
                Download CV ↗
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;

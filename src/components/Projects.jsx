import React, { useState } from 'react';
import Reveal from './Reveal';
import { ArrowUpRight, GithubIcon } from './Icons';

const Projects = ({ setHovered, projects = [] }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="w-full py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <Reveal>
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-sm text-zinc-500 uppercase tracking-[0.3em] font-medium mb-4">Selected Work</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Featured <br /> <span className="text-zinc-500">Projects.</span>
            </h3>
          </div>
          <a
            href="https://github.com/AkashGaragad"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHovered?.(true)}
            onMouseLeave={() => setHovered?.(false)}
            className="group flex items-center gap-3 text-sm uppercase tracking-widest font-semibold hover:text-white transition-colors"
          >
            GitHub Archive
            <span className="p-2 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>
        </div>
      </Reveal>

      <div className="flex flex-col gap-24 md:gap-32">
        {projects.map((project, i) => {
          const indexStr = String(i + 1).padStart(2, '0');
          const techs = Array.isArray(project.technologies) ? project.technologies : [];
          const categoryLabel = techs.slice(0, 2).join(' & ') || 'Featured Build';
          const fallbackImg =
            'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop';

          return (
            <div
              key={project.id || i}
              className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center group`}
            >
              <div className="w-full md:w-3/5 perspective-1000">
                <Reveal delay={100}>
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="relative w-full aspect-video rounded-2xl overflow-hidden cursor-pointer transform transition-transform duration-700 hover:scale-[1.02] shadow-2xl shadow-black/50 border border-white/5"
                    onMouseEnter={() => setHovered?.(true)}
                    onMouseLeave={() => setHovered?.(false)}
                  >
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img
                      src={project.image_url || fallbackImg}
                      alt={project.title}
                      className="w-full h-full object-cover filter grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    />

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                      <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transform scale-50 group-hover:scale-100 transition-transform duration-500 delay-100">
                        <span className="text-white text-sm uppercase tracking-widest font-bold">View</span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="w-full md:w-2/5 flex flex-col justify-center">
                <Reveal delay={250}>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-5xl font-black text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]">
                      {indexStr}
                    </span>
                    <span className="h-[1px] w-12 bg-white/20"></span>
                    <span className="text-sm text-zinc-400 uppercase tracking-widest">{categoryLabel}</span>
                  </div>
                  <h4 className="text-4xl font-bold mb-6 group-hover:text-white transition-colors">{project.title}</h4>
                  <p className="text-zinc-400 text-lg leading-relaxed mb-6 font-light">{project.description}</p>

                  {techs.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-8">
                      {techs.map((t, tidx) => (
                        <span
                          key={tidx}
                          className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-6">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-2 text-sm uppercase tracking-widest font-bold hover:gap-4 transition-all pb-2 border-b border-white/20 hover:border-white w-max"
                    >
                      Case Study <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" /> Source
                      </a>
                    )}

                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        Live Demo <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </Reveal>
              </div>
            </div>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-zinc-950 border border-white/10 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedProject.image_url && (
              <div className="aspect-video w-full overflow-hidden bg-zinc-900">
                <img
                  src={selectedProject.image_url}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-start gap-4 mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white">{selectedProject.title}</h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-3 py-1 rounded-full border border-white/15 text-xs uppercase tracking-widest text-zinc-400 hover:text-white"
                >
                  Close
                </button>
              </div>
              <p className="text-zinc-300 leading-relaxed mb-6">{selectedProject.description}</p>
              {Array.isArray(selectedProject.technologies) && selectedProject.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.technologies.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-zinc-300">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap gap-4">
                {selectedProject.github_url && (
                  <a
                    href={selectedProject.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
                  >
                    View GitHub ↗
                  </a>
                )}
                {selectedProject.live_url && (
                  <a
                    href={selectedProject.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:border-white transition-colors"
                  >
                    Live Preview ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;

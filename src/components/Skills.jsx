import React, { useMemo, useState } from 'react';
import Reveal from './Reveal';

const Skills = ({ setHovered, skills = [], skillPillars = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = new Set(skills.map((s) => s.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  const skillNames = skills.map((s) => (typeof s === 'string' ? s : s.name));

  return (
    <section id="skills" className="w-full py-32 bg-zinc-900/50 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Capabilities.</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl font-light">
            My technical and infrastructure skillset designed for reliable systems, networking, and modern software.
          </p>
        </Reveal>
      </div>

      {/* Animated Marquee */}
      {skillNames.length > 0 && (
        <div className="relative flex overflow-x-hidden whitespace-nowrap py-10 group">
          <div className="animate-[marquee_24s_linear_infinite] flex space-x-16 items-center">
            {skillNames.map((skill, i) => (
              <div key={i} className="flex items-center space-x-16">
                <span className="text-5xl md:text-7xl font-black uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)] hover:text-white hover:[-webkit-text-stroke:1px_rgba(255,255,255,1)] transition-all duration-300 cursor-default">
                  {skill}
                </span>
                <span className="text-3xl text-zinc-700">✧</span>
              </div>
            ))}
          </div>
          <div className="absolute top-10 animate-[marquee2_24s_linear_infinite] flex space-x-16 items-center">
            {skillNames.map((skill, i) => (
              <div key={`dup-${i}`} className="flex items-center space-x-16">
                <span className="text-5xl md:text-7xl font-black uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)] hover:text-white hover:[-webkit-text-stroke:1px_rgba(255,255,255,1)] transition-all duration-300 cursor-default">
                  {skill}
                </span>
                <span className="text-3xl text-zinc-700">✧</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Categorized Skills Grid */}
      {skills.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold border transition-all ${
                  selectedCategory === cat
                    ? 'bg-white text-black border-white'
                    : 'bg-zinc-950/60 text-zinc-400 border-white/10 hover:text-white hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill, idx) => (
              <div
                key={skill.id || `${skill.name}-${idx}`}
                onMouseEnter={() => setHovered?.(true)}
                onMouseLeave={() => setHovered?.(false)}
                className="p-5 rounded-2xl bg-zinc-950/80 border border-white/5 hover:border-white/20 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-white">{skill.name}</h4>
                    {skill.category && (
                      <span className="text-[11px] uppercase tracking-widest text-zinc-500">{skill.category}</span>
                    )}
                  </div>
                  {typeof skill.proficiency === 'number' && skill.proficiency > 0 && (
                    <span className="text-xs font-mono text-zinc-400">{skill.proficiency}%</span>
                  )}
                </div>
                {typeof skill.proficiency === 'number' && skill.proficiency > 0 && (
                  <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Capability Pillars */}
      {skillPillars.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillPillars.map((pillar, i) => (
            <Reveal key={i} delay={i * 150}>
              <div
                className="p-8 rounded-2xl bg-zinc-950 border border-white/5 hover:border-white/20 transition-all duration-500 group relative overflow-hidden h-full"
                onMouseEnter={() => setHovered?.(true)}
                onMouseLeave={() => setHovered?.(false)}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-zinc-800 to-zinc-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                <p className="text-zinc-400 leading-relaxed font-light">{pillar.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
};

export default Skills;

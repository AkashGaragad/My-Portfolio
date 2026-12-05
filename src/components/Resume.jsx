import React from 'react';
import Reveal from './Reveal';
import defaultResumePdf from '../../assets/Akash_Garagad_Resume.pdf';

function formatDateRange(startDate, endDate, isCurrent) {
  const fmt = (d) => {
    if (!d) return '';
    const parsed = new Date(d);
    if (Number.isNaN(parsed.getTime())) return d;
    return parsed.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };
  const start = fmt(startDate);
  const end = isCurrent ? 'Present' : fmt(endDate);
  if (start && end) return `${start} - ${end}`;
  return start || end || '';
}

const Resume = ({ experiences = [], certifications = [], profile }) => {
  const resumeHref = profile?.resume_url || defaultResumePdf;

  return (
    <section id="experience" className="w-full py-32 px-6 md:px-12 max-w-4xl mx-auto">
      <Reveal>
        <div className="text-center mb-20">
          <h2 className="text-sm text-zinc-500 uppercase tracking-[0.3em] font-medium mb-4">Experience & Education</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tighter">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">Journey.</span>
          </h3>
          {resumeHref && (
            <div className="mt-6">
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs uppercase tracking-widest font-semibold text-zinc-200 transition-colors"
              >
                View Full Resume (PDF) ↗
              </a>
            </div>
          )}
        </div>
      </Reveal>

      <div className="space-y-16">
        <div className="relative border-l border-white/10 pl-8 md:pl-0 md:border-none">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2"></div>

          {experiences.map((item, i) => {
            const side = i % 2 === 0 ? 'right' : 'left';
            const dateLabel = item.year || formatDateRange(item.start_date, item.end_date, item.is_current);
            return (
              <Reveal key={item.id || i} delay={i * 120}>
                <div
                  className={`relative mb-12 md:mb-20 w-full md:w-1/2 ${
                    side === 'left'
                      ? 'md:pr-16 md:ml-0 md:text-right'
                      : 'md:pl-16 md:ml-auto md:text-left'
                  } text-left group`}
                >
                  <div
                    className={`absolute top-1 ${
                      side === 'left' ? '-left-10 md:-right-[5px] md:left-auto' : '-left-10 md:-left-[5px]'
                    } w-3 h-3 rounded-full bg-zinc-800 border-2 border-zinc-500 group-hover:border-white group-hover:bg-white transition-colors duration-300 z-10`}
                  ></div>

                  {dateLabel && <span className="text-sm text-zinc-500 font-mono tracking-wider">{dateLabel}</span>}
                  <h4 className="text-2xl font-bold mt-2 mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-500 transition-all">
                    {item.job_title || item.title}
                  </h4>
                  <p className="text-zinc-300 font-medium">{item.company}</p>
                  {item.description && (
                    <p className="text-zinc-400 text-sm mt-2 leading-relaxed font-light">{item.description}</p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {certifications.length > 0 && (
        <Reveal delay={300}>
          <div className="mt-20 space-y-6">
            <h4 className="text-2xl font-bold mb-6 text-center">Professional Certifications</h4>
            <div className="grid grid-cols-1 gap-6">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-white/20 transition-all duration-300"
                >
                  <div className="text-left">
                    <h4 className="text-xl font-bold mb-1">{cert.title}</h4>
                    <p className="text-zinc-500 text-xs mb-2 font-mono">{cert.issuer}</p>
                    <p className="text-zinc-400 text-sm">{cert.desc}</p>
                  </div>
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-bold uppercase tracking-widest transition-colors text-center text-white"
                    >
                      View Credential
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
};

export default Resume;

import React from 'react';
import Reveal from './Reveal';
import defaultProfileImg from '../../assets/Profileimage.jpeg';

const About = ({ setHovered, profile, aboutExtras }) => {
  const imageSrc = profile?.profile_image || defaultProfileImg;
  const headlinePrefix = aboutExtras?.headlinePrefix || 'I deliver reliable IT solutions and keep technology running smoothly with';
  const headlineHighlight = aboutExtras?.headlineHighlight || 'efficient systems.';
  const bio = profile?.bio || '';
  const secondaryBio = aboutExtras?.secondaryBio || '';
  const badgeLabel = aboutExtras?.badgeLabel || 'BCA';
  const badgeSublabel = aboutExtras?.badgeSublabel || 'Graduate 2026';
  const stats = aboutExtras?.stats || [
    { value: '6', label: 'Hackathons' },
    { value: '8.9', label: 'BCA CGPA' },
    { value: '100%', label: 'Dedicated' },
  ];

  return (
    <section id="about" className="w-full py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
        <div className="md:col-span-5 relative group">
          <Reveal>
            <div
              className="aspect-[4/5] relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/10"
              onMouseEnter={() => setHovered?.(true)}
              onMouseLeave={() => setHovered?.(false)}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 to-transparent z-10 mix-blend-multiply"></div>
              <div className="absolute inset-0 flex items-center justify-center text-zinc-700 text-6xl font-black opacity-20">
                IMAGE
              </div>
              <img
                src={imageSrc}
                alt={profile?.name || 'Akash Garagad'}
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 p-6 bg-zinc-950 border border-white/10 rounded-xl backdrop-blur-xl animate-[bounce_5s_ease-in-out_infinite]">
              <p className="text-4xl font-bold text-white mb-1">{badgeLabel}</p>
              <p className="text-sm text-zinc-400">{badgeSublabel}</p>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:pl-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-sm text-zinc-500 uppercase tracking-[0.3em] font-medium">About Me</h2>
              {profile?.location && (
                <span className="text-xs text-zinc-500 border border-white/10 rounded-full px-3 py-0.5">
                  {profile.location}
                </span>
              )}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h3 className="text-3xl md:text-5xl font-semibold leading-tight mb-8">
              {headlinePrefix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                {headlineHighlight}
              </span>
            </h3>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6 font-light whitespace-pre-line">{bio}</p>
            {secondaryBio && (
              <p className="text-zinc-400 text-lg leading-relaxed mb-10 font-light whitespace-pre-line">
                {secondaryBio}
              </p>
            )}
          </Reveal>

          <Reveal delay={300}>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <h4 className="text-3xl font-bold mb-1">{stat.value}</h4>
                  <p className="text-sm text-zinc-500 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;

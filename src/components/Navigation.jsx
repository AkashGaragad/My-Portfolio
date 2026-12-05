import React, { useState } from 'react';
import defaultProfileImg from '../../assets/Profileimage.jpeg';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Blogs', id: 'blogs' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
];

const Navigation = ({ scrolled, activeSection, setHovered, scrollTo, profile, brand }) => {
  const [isOpen, setIsOpen] = useState(false);
  const avatarSrc = profile?.profile_image || defaultProfileImg;
  const brandName = brand?.brandName || 'AKASH';

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        scrolled || isOpen ? 'py-4 bg-zinc-950/85 backdrop-blur-md border-b border-white/5' : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center relative z-50">
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onMouseEnter={() => setHovered?.(true)}
          onMouseLeave={() => setHovered?.(false)}
          onClick={() => {
            scrollTo('home');
            setIsOpen(false);
          }}
        >
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20 group-hover:border-white transition-colors duration-300 shrink-0">
            <img src={avatarSrc} alt={profile?.name || brandName} className="w-full h-full object-cover" />
          </div>
          <div className="relative text-xl font-bold tracking-tighter">
            <span className="relative z-10">{brandName}</span>
            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></div>
          </div>
        </div>

        <div className="hidden lg:flex gap-7 text-sm font-medium tracking-wide">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              onMouseEnter={() => setHovered?.(true)}
              onMouseLeave={() => setHovered?.(false)}
              className={`relative group overflow-hidden py-1 ${
                activeSection === item.id ? 'text-white' : 'text-zinc-400 hover:text-white transition-colors duration-300'
              }`}
            >
              <span className="relative z-10">{item.label}</span>
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white rounded-full"></span>
              )}
            </button>
          ))}
        </div>

        <button
          className="lg:hidden text-zinc-300 hover:text-white focus:outline-none transition-transform duration-300"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      <div
        className={`fixed inset-x-0 top-0 bg-zinc-950/95 backdrop-blur-lg border-b border-white/5 transition-all duration-300 ease-in-out lg:hidden z-30 ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-10 invisible pointer-events-none'
        }`}
      >
        <div className="pt-24 pb-8 px-6 flex flex-col gap-4 text-base font-medium tracking-wide">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                scrollTo(item.id);
                setIsOpen(false);
              }}
              className={`text-left py-2 border-b border-white/5 transition-all duration-200 ${
                activeSection === item.id
                  ? 'text-white pl-2 border-l-2 border-l-white border-b-transparent'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

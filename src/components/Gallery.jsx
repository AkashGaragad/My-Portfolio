import React, { useMemo, useState } from 'react';
import Reveal from './Reveal';

const HEIGHT_CLASSES = ['h-64', 'h-96', 'h-80', 'h-96', 'h-64', 'h-80', 'h-80', 'h-80'];

const Gallery = ({ setHovered, gallery = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const categories = useMemo(() => {
    const cats = new Set(gallery.map((g) => g.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [gallery]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return gallery;
    return gallery.filter((g) => g.category === selectedCategory);
  }, [gallery, selectedCategory]);

  return (
    <section id="gallery" className="w-full py-32 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Moments & <span className="text-zinc-600">Milestones.</span>
            </h2>
            {categories.length > 1 && (
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold border transition-all ${
                      selectedCategory === cat
                        ? 'bg-white text-black border-white'
                        : 'bg-zinc-900 text-zinc-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, i) => {
            const heightClass = HEIGHT_CLASSES[i % HEIGHT_CLASSES.length];
            return (
              <Reveal key={item.id || i} delay={i * 80}>
                <div
                  onClick={() => setLightboxItem(item)}
                  className={`relative w-full ${heightClass} rounded-xl overflow-hidden group mb-6 break-inside-avoid bg-zinc-900 cursor-pointer border border-white/5`}
                  onMouseEnter={() => setHovered?.(true)}
                  onMouseLeave={() => setHovered?.(false)}
                >
                  <img
                    src={item.image_url}
                    alt={item.title || 'Gallery image'}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-75 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {item.category && (
                      <span className="inline-block text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-white/15 text-zinc-200 mb-2">
                        {item.category}
                      </span>
                    )}
                    <p className="text-white font-bold tracking-wide">{item.title}</p>
                    {item.description && (
                      <p className="text-xs text-zinc-300 uppercase tracking-widest mt-1">{item.description}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxItem.image_url}
              alt={lightboxItem.title || 'Gallery preview'}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-lg font-bold text-white">{lightboxItem.title}</h4>
                {lightboxItem.description && <p className="text-sm text-zinc-400">{lightboxItem.description}</p>}
              </div>
              <button
                onClick={() => setLightboxItem(null)}
                className="px-4 py-1.5 rounded-full border border-white/15 text-xs uppercase tracking-widest text-zinc-300 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;

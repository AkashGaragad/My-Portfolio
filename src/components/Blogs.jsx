import React, { useState } from 'react';
import Reveal from './Reveal';
import { ArrowUpRight } from './Icons';

export function ArticleContent({ content = '' }) {
  const blocks = content.split(/\n\n+/);
  return (
    <div className="space-y-4 text-zinc-300 leading-relaxed">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith('### ')) {
          return (
            <h4 key={idx} className="text-xl font-bold text-white pt-4">
              {trimmed.replace(/^###\s+/, '')}
            </h4>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h3 key={idx} className="text-2xl font-bold text-white pt-4">
              {trimmed.replace(/^##\s+/, '')}
            </h3>
          );
        }
        if (trimmed.startsWith('# ')) {
          return (
            <h2 key={idx} className="text-3xl font-bold text-white pt-4">
              {trimmed.replace(/^#\s+/, '')}
            </h2>
          );
        }
        if (trimmed.split('\n').every((line) => line.trim().startsWith('- ') || /^\d+\.\s/.test(line.trim()))) {
          return (
            <ul key={idx} className="list-disc pl-6 space-y-2 text-zinc-300">
              {trimmed.split('\n').map((line, lidx) => (
                <li key={lidx}>{line.trim().replace(/^(-\s+|\d+\.\s+)/, '')}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={idx} className="whitespace-pre-line">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

const Blogs = ({ setHovered, blogs = [] }) => {
  const [activeBlog, setActiveBlog] = useState(null);

  return (
    <section id="blogs" className="w-full py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
      <Reveal>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm text-zinc-500 uppercase tracking-[0.3em] font-medium mb-4">Writing & Notes</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Technical <span className="text-zinc-500">Blogs.</span>
            </h3>
          </div>
          <p className="text-zinc-400 max-w-md font-light">
            Guides, troubleshooting playbooks, and learnings from IT infrastructure, networking, and software development.
          </p>
        </div>
      </Reveal>

      {blogs.length === 0 ? (
        <div className="p-12 rounded-2xl border border-white/10 bg-zinc-900/40 text-center text-zinc-400">
          No published articles yet. Publish your first post from the Admin CMS.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => {
            const dateStr = blog.published_at || blog.created_at;
            const formattedDate = dateStr
              ? new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
              : 'Published';

            return (
              <Reveal key={blog.id || blog.slug || idx} delay={idx * 100}>
                <article
                  onClick={() => setActiveBlog(blog)}
                  onMouseEnter={() => setHovered?.(true)}
                  onMouseLeave={() => setHovered?.(false)}
                  className="group cursor-pointer rounded-2xl overflow-hidden bg-zinc-900/50 border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col h-full"
                >
                  {blog.cover_image && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                      <img
                        src={blog.cover_image}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{formattedDate}</span>
                      <h4 className="text-xl font-bold mt-2 mb-3 text-white group-hover:text-blue-300 transition-colors">
                        {blog.title}
                      </h4>
                      <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 mb-6">{blog.excerpt}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-zinc-300 group-hover:text-white">
                      Read Article <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      )}

      {/* Article Reader Modal */}
      {activeBlog && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setActiveBlog(null)}
        >
          <div
            className="bg-zinc-950 border border-white/10 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {activeBlog.cover_image && (
              <div className="aspect-video w-full overflow-hidden bg-zinc-900">
                <img src={activeBlog.cover_image} alt={activeBlog.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-6 md:p-10">
              <div className="flex justify-between items-start gap-4 mb-6">
                <div>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">
                    {activeBlog.published_at
                      ? new Date(activeBlog.published_at).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })
                      : 'Article'}
                  </p>
                  <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">{activeBlog.title}</h2>
                </div>
                <button
                  onClick={() => setActiveBlog(null)}
                  className="shrink-0 px-3 py-1.5 rounded-full border border-white/15 text-xs uppercase tracking-widest text-zinc-400 hover:text-white"
                >
                  Close
                </button>
              </div>
              {activeBlog.excerpt && (
                <p className="text-lg text-zinc-400 italic border-l-2 border-white/20 pl-4 mb-8">{activeBlog.excerpt}</p>
              )}
              <ArticleContent content={activeBlog.content || ''} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blogs;

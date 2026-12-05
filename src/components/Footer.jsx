import React from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

const Footer = ({ brand }) => {
  const footerText = brand?.footerText || 'Akash. Portfolio.';
  return (
    <footer className="w-full py-8 px-6 border-t border-white/10 bg-zinc-950 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-zinc-500 text-sm uppercase tracking-widest font-medium text-center sm:text-left">
          © {new Date().getFullYear()} {footerText} <span className="mx-2">|</span> Built with{' '}
          <span className="text-red-500 animate-pulse">♥</span>
        </p>
        <Link
          to="/admin"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-zinc-600 hover:text-zinc-300 transition-colors"
          title="Private Admin CMS"
        >
          <Lock className="w-3.5 h-3.5" />
          Admin
        </Link>
      </div>
    </footer>
  );
};

export default Footer;

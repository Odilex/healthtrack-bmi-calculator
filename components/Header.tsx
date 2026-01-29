
import React from 'react';

const Header: React.FC = () => {
  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 bg-teal-400 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current">
               <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">HealthTrack</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-slate-600 hover:text-teal-500 font-medium transition-colors">Calculators</a>
          <a href="#" className="text-slate-600 hover:text-teal-500 font-medium transition-colors">Coaching</a>
          <a href="#" className="text-slate-600 hover:text-teal-500 font-medium transition-colors">Programs</a>
          <a href="#" className="text-slate-600 hover:text-teal-500 font-medium transition-colors">About Us</a>
        </div>

        {/* CTA Button */}
        <button className="bg-teal-400 hover:bg-teal-500 text-slate-900 font-bold px-6 py-2.5 rounded-full transition-all active:scale-95 text-sm md:text-base">
          Login
        </button>
      </div>
    </nav>
  );
};

export default Header;

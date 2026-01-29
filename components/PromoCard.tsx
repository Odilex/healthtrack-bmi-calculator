
import React from 'react';

const PromoCard: React.FC = () => {
  return (
    <div className="relative group overflow-hidden rounded-[2.5rem] aspect-[4/5] md:aspect-auto md:h-full shadow-2xl shadow-slate-200">
      {/* Background Image */}
      <img 
        src="https://picsum.photos/seed/healthtrack/800/1000" 
        alt="Health and Wellness"
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
        <div className="space-y-6">
          <span className="inline-block bg-teal-400 text-slate-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-md">
            Premium Coaching
          </span>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight max-w-md">
            Beyond numbers: Personalize your health journey.
          </h2>
          
          <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-sm">
            A healthy BMI is just the beginning. Our expert coaches help you optimize your metabolism, build muscle, and feel your best.
          </p>

          <button className="bg-white hover:bg-teal-50 text-slate-900 font-bold px-8 py-4 rounded-2xl flex items-center gap-3 transition-all active:scale-95 group/btn">
            Book a Discovery Call
            <svg 
              className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromoCard;

import React from 'react';
import { PricingPackage } from '../types';
import { Check, Star, Zap, Diamond, ArrowRight, MessageCircle } from 'lucide-react';

interface PricingCardProps {
  pkg: PricingPackage;
}

export const PricingCard: React.FC<PricingCardProps> = ({ pkg }) => {
  const isGreen = pkg.theme === 'green';
  const isBlack = pkg.theme === 'black';
  const isBeige = pkg.theme === 'beige';

  // Dynamic styles based on theme
  const borderColor = isGreen 
    ? 'border-brand-green' 
    : 'border-brand-gold/20';
      
  const shadowClass = isGreen 
    ? 'shadow-[0_0_60px_-15px_rgba(27,77,62,0.6)]' 
    : 'shadow-2xl';

  const buttonClass = isGreen
    ? 'bg-brand-green text-white hover:bg-brand-green-light border-brand-green'
    : isBlack
        ? 'bg-brand-gold text-brand-black hover:bg-brand-beige border-brand-gold'
        : 'bg-transparent text-brand-gold border-brand-gold/30 hover:bg-brand-gold/10';

  const iconColor = isGreen 
    ? 'text-brand-green-light' 
    : 'text-brand-gold';

  // WhatsApp Configuration
  const whatsappNumber = '966558638243';
  const whatsappMessage = encodeURIComponent(`Hello, I am interested in the ${pkg.name}. Can we discuss the details?`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className={`relative flex flex-col p-10 rounded-sm border ${borderColor} bg-neutral-900/90 backdrop-blur-xl transition-all duration-500 ${shadowClass} h-full min-h-[600px]`}>
      
      {pkg.isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-green text-brand-beige text-[10px] font-heading font-bold px-6 py-2 uppercase tracking-[0.2em] flex items-center gap-2 shadow-xl whitespace-nowrap z-20 border border-brand-green-light/50 rounded-sm">
          Most Popular Choice
        </div>
      )}

      <div className="mb-10 text-center border-b border-brand-beige/5 pb-10">
        <div className="text-brand-gold font-mono text-[10px] mb-5 tracking-[0.4em] opacity-80">{pkg.number}</div>
        <h3 className={`text-3xl font-heading font-bold mb-6 text-brand-beige`}>
          {pkg.name.replace(' PACKAGE', '')}
        </h3>
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-4xl font-sans font-light tracking-tight text-brand-beige">{pkg.price}</span>
          <span className="text-sm text-brand-beige-dim font-medium tracking-widest">{pkg.currency}</span>
        </div>
        <span className="text-[10px] text-brand-beige-dim/60 uppercase tracking-[0.3em] mt-3 block font-sans">{pkg.period}</span>
      </div>

      <div className="mb-10 space-y-6 text-center">
        <div className="text-sm text-brand-beige-dim font-light font-sans">
          <span className="text-brand-beige/30 block text-[9px] uppercase tracking-[0.25em] mb-2 font-heading font-semibold">Best For</span>
          {pkg.bestFor}
        </div>
        <div className="text-sm text-brand-beige-dim mt-4 font-light font-sans">
          <span className="text-brand-beige/30 block text-[9px] uppercase tracking-[0.25em] mb-2 font-heading font-semibold">Goal</span>
          {pkg.goal}
        </div>
      </div>

      <div className="flex-grow space-y-6 mb-12">
        <div className="text-[9px] font-bold text-brand-beige/20 uppercase tracking-[0.25em] mb-6 text-center font-heading">Included Features</div>
        <ul className="space-y-5">
          {pkg.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-4 text-sm group">
              <div className={`mt-1 min-w-[14px] ${iconColor}`}>
                {isGreen ? <Star size={14} fill="currentColor" className="opacity-80" /> : <Diamond size={14} className="opacity-80" />}
              </div>
              <div>
                <span className="font-semibold text-brand-beige block group-hover:text-white transition-colors tracking-wide leading-snug font-heading">{feature.label}</span>
                {feature.detail && (
                  <p className="text-brand-beige-dim/70 text-[12px] mt-1 leading-relaxed font-sans font-light">{feature.detail}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full py-4 rounded-sm font-heading font-bold uppercase tracking-[0.15em] text-[11px] transition-all duration-300 transform active:scale-95 border flex items-center justify-center gap-3 group ${buttonClass}`}
      >
        Select Package <MessageCircle size={16} className="group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
};
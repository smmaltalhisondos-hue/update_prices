import React, { useState, useEffect } from 'react';
import { PACKAGES, STRATEGY_NOTE } from './data/packages';
import { PricingCard } from './components/PricingCard';
import { AiConsultant } from './components/AiConsultant';
import { Eye, EyeOff, Info, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [showStrategy, setShowStrategy] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // 0: Intro, 1: Connect, 2: Engage, 3: Amplify, 4: Terms
  const totalSlides = 5;

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const renderSlideContent = () => {
    // Animation key ensures React remounts/animates on change
    const contentKey = `slide-${currentSlide}`;
    const animationClass = "animate-fade-in-up";

    switch (currentSlide) {
      case 0: // Intro Slide
        return (
          <div key={contentKey} className={`text-center max-w-5xl px-6 ${animationClass}`}>
             <div className="mb-12 inline-block">
                {/* Text-based Logo Linked to Agency Site */}
                <a 
                  href="https://nabtasocial.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-2"
                >
                  <span className="font-heading font-bold text-4xl md:text-5xl text-brand-beige tracking-tight group-hover:text-brand-gold transition-colors duration-500">
                    Nabta Social.
                  </span>
                  <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-brand-gold/70 group-hover:tracking-[0.6em] transition-all duration-500 font-medium">
                    Visit Agency Website
                  </span>
                </a>
             </div>

            <div className="relative">
              <h1 className="text-5xl md:text-8xl font-heading font-extrabold text-white mb-8 leading-none tracking-tight">
                DEFINE YOUR <br/> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green-light to-brand-green">DIGITAL ERA</span>
              </h1>
              
              <div className="w-24 h-1 bg-brand-gold mx-auto mb-8"></div>

              <p className="text-lg md:text-2xl text-brand-beige/80 leading-relaxed max-w-2xl mx-auto mb-12 font-sans font-light">
                Transforming casual scrollers into loyal communities through strategic storytelling.
              </p>
            </div>

            <button 
              onClick={nextSlide}
              className="group bg-transparent border border-brand-gold/40 text-brand-beige px-10 py-4 rounded-sm font-heading font-semibold tracking-[0.15em] hover:bg-brand-gold hover:text-brand-black hover:border-brand-gold transition-all duration-500 text-sm flex items-center gap-3 mx-auto"
            >
              EXPLORE PACKAGES <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>
        );
      
      case 1: // Connect Package
        return (
          <div key={contentKey} className={`w-full max-w-[500px] ${animationClass}`}>
             <div className="text-center mb-8">
                <span className="text-brand-gold/80 text-[11px] font-heading font-semibold tracking-[0.3em] uppercase border-b border-brand-gold/20 pb-2">Entry Level Tier</span>
             </div>
            <PricingCard pkg={PACKAGES[0]} />
          </div>
        );

      case 2: // Engage Package
        return (
          <div key={contentKey} className={`w-full max-w-[500px] ${animationClass}`}>
             <div className="text-center mb-8">
                <span className="text-brand-green-light text-[11px] font-heading font-semibold tracking-[0.3em] uppercase border-b border-brand-green-light/30 pb-2">Recommended for Growth</span>
             </div>
            <PricingCard pkg={PACKAGES[1]} />
          </div>
        );

      case 3: // Amplify Package
        return (
          <div key={contentKey} className={`w-full max-w-[500px] ${animationClass}`}>
             <div className="text-center mb-8">
                <span className="text-brand-beige text-[11px] font-heading font-semibold tracking-[0.3em] uppercase border-b border-brand-beige/30 pb-2">Market Dominance Tier</span>
             </div>
            <PricingCard pkg={PACKAGES[2]} />
          </div>
        );

      case 4: // Payment Terms
        return (
          <div key={contentKey} className={`max-w-4xl px-6 ${animationClass}`}>
            <div className="bg-neutral-900/40 border border-brand-gold/10 rounded-sm p-12 md:p-20 text-center backdrop-blur-md shadow-2xl relative overflow-hidden">
              {/* Gold Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-black via-brand-gold to-brand-black opacity-50"></div>

              <div className="mb-8">
                <span className="text-brand-gold text-xs font-heading font-bold tracking-[0.3em] uppercase">Next Steps</span>
              </div>
              <h3 className="text-4xl md:text-6xl font-heading font-bold text-brand-beige mb-10">Secure Your Slot</h3>
              <div className="space-y-6 text-lg text-brand-beige/70 leading-relaxed font-sans font-light">
                <p>
                  To initiate production, a <span className="text-brand-gold font-medium">50% Deposit</span> is required via Bank Transfer.
                </p>
                <div className="w-12 h-px bg-brand-gold/30 mx-auto my-6"></div>
                <p>
                  Balance due upon creative completion, prior to final file delivery.
                </p>
              </div>
              <div className="mt-12 flex flex-col md:flex-row gap-5 justify-center items-center">
                <a 
                  href="mailto:info@nabtasocial.com?subject=Ready to Start Production"
                  className="bg-brand-green text-white px-12 py-4 rounded-sm font-heading font-semibold tracking-[0.15em] text-sm hover:bg-brand-green-light transition-colors min-w-[200px]"
                >
                  EMAIL TO BOOK
                </a>
                <button 
                  onClick={() => setCurrentSlide(0)}
                  className="text-xs text-brand-beige/40 hover:text-brand-gold uppercase tracking-[0.2em] transition-colors py-4 font-heading font-medium"
                >
                  Back to Start
                </button>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="h-screen w-screen bg-brand-black text-brand-beige font-sans overflow-hidden relative flex flex-col">
      
      {/* Cinematic Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-dark z-50">
        <div 
          className="h-full bg-brand-gold transition-all duration-700 ease-out"
          style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
        ></div>
      </div>

      {/* Ambient Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-green/10 blur-[180px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none z-0"></div>
      
      {/* Main Stage */}
      <main className="flex-grow relative z-10 flex items-center justify-center w-full h-full overflow-y-auto no-scrollbar px-4">
         <div className="py-10 w-full flex justify-center items-center min-h-full">
            {renderSlideContent()}
         </div>
      </main>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        disabled={currentSlide === 0}
        className={`hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full border border-brand-beige/5 text-brand-beige/30 hover:text-brand-gold hover:border-brand-gold/40 transition-all duration-300 hover:scale-110 ${currentSlide === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <ChevronLeft size={32} strokeWidth={1.5} />
      </button>

      <button 
        onClick={nextSlide}
        disabled={currentSlide === totalSlides - 1}
        className={`hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full border border-brand-beige/5 text-brand-beige/30 hover:text-brand-gold hover:border-brand-gold/40 transition-all duration-300 hover:scale-110 ${currentSlide === totalSlides - 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <ChevronRight size={32} strokeWidth={1.5} />
      </button>

      {/* Slide Indicators (Bottom) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-500 rounded-full ${
              currentSlide === idx 
                ? 'w-2.5 h-2.5 bg-brand-gold' 
                : 'w-2.5 h-2.5 bg-brand-beige/10 hover:bg-brand-beige/30'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Internal Strategy Toggle */}
      <div className="fixed bottom-6 left-6 z-40 opacity-0 hover:opacity-100 transition-opacity duration-500">
        <button 
          onClick={() => setShowStrategy(!showStrategy)}
          className="flex items-center gap-2 bg-brand-black/80 text-brand-beige/50 px-3 py-2 rounded-sm text-[10px] uppercase tracking-widest border border-brand-beige/10 font-sans"
        >
          {showStrategy ? <EyeOff size={12} /> : <Eye size={12} />}
          <span className="hidden sm:inline">{showStrategy ? 'Hide Strategy' : 'Strategy'}</span>
        </button>
      </div>

      {/* Strategy Modal */}
      {showStrategy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
          <div className="bg-neutral-900 border border-brand-gold/20 w-full max-w-2xl rounded-sm p-8 relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <button 
              onClick={() => setShowStrategy(false)}
              className="absolute top-4 right-4 text-brand-beige-dim hover:text-brand-beige"
            >
              <Info size={20} />
            </button>
            <h3 className="text-xl font-heading font-bold text-brand-beige mb-6">Internal Agency Strategy</h3>
            <div className="prose prose-invert prose-sm max-w-none">
              <p className="text-brand-beige-dim whitespace-pre-line leading-7 font-light font-sans">
                {STRATEGY_NOTE}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* AI Consultant Widget */}
      <AiConsultant />

    </div>
  );
};

export default App;
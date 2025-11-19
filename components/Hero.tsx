import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOrderNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow }) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-brand-dark flex items-center">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-gray/30 to-transparent pointer-events-none"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pt-24 lg:pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 w-fit mb-6">
               <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse"></span>
               <span className="text-brand-orange text-sm font-bold tracking-wider uppercase">Premium Smash Burgers</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]">
              FORGED IN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-yellow">
                FLAME
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-10 font-light max-w-lg leading-relaxed">
              Experience the perfect burger. Double smash patties, artisan buns, and fresh ingredients forged into a masterpiece of flavor right before your eyes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onOrderNow}
                className="bg-brand-orange hover:bg-brand-red text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-orange/20"
              >
                View Menu <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => document.getElementById('ai-chef-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 border border-white/20"
              >
                Ask AI Chef
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end items-center">
             {/* Back Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-brand-orange/20 to-brand-yellow/10 rounded-full blur-[80px] pointer-events-none"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=900&q=80" 
              alt="The Ultimate Burger" 
              className="relative z-10 w-full max-w-lg object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 rotate-[-5deg] hover:rotate-0 rounded-3xl"
            />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-brand-dark/80 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-xl hidden md:block">
              <div className="flex items-center gap-3">
                <div className="text-brand-yellow text-3xl font-display font-bold">4.9</div>
                <div className="text-xs text-gray-400">
                  <div className="flex text-brand-yellow mb-1">★★★★★</div>
                  <span>2k+ Reviews</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
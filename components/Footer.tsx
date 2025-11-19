import React from 'react';
import { Flame, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4">
                <div className="bg-brand-orange p-1.5 rounded-lg">
                  <Flame className="h-5 w-5 text-white" />
                </div>
                <span className="font-display font-bold text-xl tracking-wide text-white">
                  BURGER<span className="text-brand-orange">FORGE</span>
                </span>
              </div>
              <p className="text-gray-500 text-sm">
                Forging the best burgers in town since 2023. Premium ingredients, unmatched flavor, and a touch of AI magic.
              </p>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-white mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Mon-Thu: 11am - 10pm</li>
              <li>Fri-Sat: 11am - 12am</li>
              <li>Sun: 12pm - 9pm</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>123 Grilling Ave, Food City</li>
              <li>(555) 123-4567</li>
              <li>hello@burgerforge.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Instagram className="w-5 h-5"/></a>
              <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Twitter className="w-5 h-5"/></a>
              <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Facebook className="w-5 h-5"/></a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} BurgerForge. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Powered by React & Google Gemini
          </p>
        </div>
      </div>
    </footer>
  );
};

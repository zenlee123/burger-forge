import React from 'react';
import { ShoppingBag, Menu as MenuIcon, Flame } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, activeTab, setActiveTab }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setActiveTab('home')}
          >
            <div className="bg-brand-orange p-2 rounded-lg group-hover:bg-brand-red transition-colors duration-300">
              <Flame className="h-6 w-6 text-white" />
            </div>
            <span className="font-display font-bold text-2xl tracking-wide text-white">
              BURGER<span className="text-brand-orange">FORGE</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Home', 'Menu', 'AI Chef'].map((item) => {
                 const tabKey = item.toLowerCase().replace(' ', '');
                 return (
                  <button
                    key={item}
                    onClick={() => setActiveTab(tabKey)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      activeTab === tabKey
                        ? 'text-brand-orange bg-white/5' 
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item}
                  </button>
                 );
              })}
            </div>
          </div>

          {/* Cart & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-gray-300 hover:text-white transition-colors"
            >
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand-orange rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-gray-300 hover:text-white">
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

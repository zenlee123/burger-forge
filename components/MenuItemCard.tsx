import React from 'react';
import { Plus, Info, Flame, Leaf } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
  isRecommended?: boolean;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onAdd, isRecommended }) => {
  return (
    <div className={`group relative bg-brand-gray rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border ${isRecommended ? 'border-brand-yellow shadow-[0_0_20px_rgba(255,193,7,0.2)]' : 'border-white/5 hover:border-brand-orange/50'}`}>
      
      {isRecommended && (
        <div className="absolute top-3 left-3 z-10 bg-brand-yellow text-black text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
          <Flame className="w-3 h-3" /> AI PICK
        </div>
      )}

      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-gray to-transparent opacity-60"></div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-display text-xl font-bold text-white group-hover:text-brand-orange transition-colors">
            {item.name}
          </h3>
          <span className="font-mono text-brand-yellow font-bold text-lg">${item.price.toFixed(2)}</span>
        </div>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 h-10">{item.description}</p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex gap-2 text-xs text-gray-500">
            {item.spicy && <span className="flex items-center text-brand-red"><Flame className="w-3 h-3 mr-1"/> Spicy</span>}
            {item.vegetarian && <span className="flex items-center text-green-500"><Leaf className="w-3 h-3 mr-1"/> Veg</span>}
            <span>{item.calories} kcal</span>
          </div>
          
          <button 
            onClick={() => onAdd(item)}
            className="bg-white/10 hover:bg-brand-orange text-white p-2 rounded-full transition-colors duration-200"
            aria-label="Add to cart"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

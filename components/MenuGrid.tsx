import React, { useState, useMemo } from 'react';
import { MenuItem, Category } from '../types';
import { MENU_ITEMS } from '../constants';
import { MenuItemCard } from './MenuItemCard';

interface MenuGridProps {
  onAddToCart: (item: MenuItem) => void;
  recommendedIds?: string[];
}

export const MenuGrid: React.FC<MenuGridProps> = ({ onAddToCart, recommendedIds = [] }) => {
  const [filter, setFilter] = useState<Category | 'ALL'>('ALL');

  const filteredItems = useMemo(() => {
    if (filter === 'ALL') return MENU_ITEMS;
    return MENU_ITEMS.filter(item => item.category === filter);
  }, [filter]);

  // Bring recommended items to the top if they exist in the current filtered view
  const sortedItems = useMemo(() => {
    return [...filteredItems].sort((a, b) => {
      const aRec = recommendedIds.includes(a.id);
      const bRec = recommendedIds.includes(b.id);
      if (aRec && !bRec) return -1;
      if (!aRec && bRec) return 1;
      return 0;
    });
  }, [filteredItems, recommendedIds]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <h2 className="font-display text-4xl font-bold text-white mb-6 md:mb-0">
          OUR <span className="text-brand-orange">MENU</span>
        </h2>
        
        <div className="flex bg-white/5 p-1 rounded-xl overflow-x-auto max-w-full">
          {['ALL', ...Object.values(Category)].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as Category | 'ALL')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                filter === cat 
                  ? 'bg-brand-orange text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {cat === 'ALL' ? 'All Items' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {sortedItems.map((item) => (
          <MenuItemCard 
            key={item.id} 
            item={item} 
            onAdd={onAddToCart}
            isRecommended={recommendedIds.includes(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

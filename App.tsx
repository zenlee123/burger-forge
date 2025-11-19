import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuGrid } from './components/MenuGrid';
import { AIChef } from './components/AIChef';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { MenuItem, CartItem } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [recommendedIds, setRecommendedIds] = useState<string[]>([]);

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleRecommendations = (ids: string[]) => {
    setRecommendedIds(ids);
    // Scroll to menu if not already visible
    if (ids.length > 0) {
      setTimeout(() => {
        document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleViewMenu = () => {
    setActiveTab('menu');
    document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle Scroll to set active tab roughly
  useEffect(() => {
    const handleScroll = () => {
       // Simple scroll spy logic could go here
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-orange selection:text-white">
      <Navbar 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if(tab === 'home') window.scrollTo({top:0, behavior:'smooth'});
          if(tab === 'menu') document.getElementById('menu-section')?.scrollIntoView({behavior:'smooth'});
          if(tab === 'aichef') document.getElementById('ai-chef-section')?.scrollIntoView({behavior:'smooth'});
        }}
      />

      <main>
        <div id="home">
          <Hero onOrderNow={handleViewMenu} />
        </div>

        <AIChef onRecommendations={handleRecommendations} />
        
        <div id="menu-section" className="bg-brand-dark border-t border-white/5">
          <MenuGrid 
            onAddToCart={addToCart}
            recommendedIds={recommendedIds}
          />
        </div>
      </main>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
    </div>
  );
};

export default App;

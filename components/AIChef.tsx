import React, { useState } from 'react';
import { Sparkles, Send, ChefHat, Loader2, X } from 'lucide-react';
import { getMenuRecommendation } from '../services/geminiService';

interface AIChefProps {
  onRecommendations: (ids: string[]) => void;
}

export const AIChef: React.FC<AIChefProps> = ({ onRecommendations }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<{reasoning: string, ids: string[]} | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const result = await getMenuRecommendation(query);
      setResponse({ reasoning: result.reasoning, ids: result.recommendedItemIds });
      onRecommendations(result.recommendedItemIds);
    } catch (error) {
      console.error("Failed to get recommendation", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-chef-section" className="bg-brand-gray border-y border-white/5 py-16 relative overflow-hidden">
       {/* Decorative background element */}
       <div className="absolute -right-20 -top-20 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none"></div>
       <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-brand-dark rounded-full border border-brand-orange/30 mb-4 shadow-lg shadow-brand-orange/10">
            <ChefHat className="w-8 h-8 text-brand-orange" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            MEET YOUR <span className="text-brand-yellow">AI CHEF</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Not sure what to eat? Tell our AI Chef what you're craving (e.g., "something spicy with bacon") and we'll build your perfect meal.
          </p>
        </div>

        <div className="bg-brand-dark p-6 rounded-2xl shadow-2xl border border-white/10">
          {/* Chat Interface */}
          <div className="space-y-4 mb-6">
            {/* Initial Bot Message */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-brand-orange" />
              </div>
              <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none text-gray-200 text-sm md:text-base">
                Hello! I'm the Forge AI. I know every ingredient in our kitchen. How are you feeling today? Hungry for a classic, or something adventurous?
              </div>
            </div>

            {/* Response Message */}
            {response && (
              <div className="flex gap-4 animate-fade-in-up">
                 <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-brand-orange" />
                </div>
                <div className="bg-brand-orange/10 border border-brand-orange/20 p-4 rounded-2xl rounded-tl-none text-white text-sm md:text-base shadow-inner">
                  <p className="font-semibold text-brand-yellow mb-1">Chef's Recommendation:</p>
                  {response.reasoning}
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="I'm craving something cheesy and crunchy..."
              className="w-full bg-brand-gray text-white px-6 py-4 pr-16 rounded-xl border border-white/10 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all placeholder:text-gray-600"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="absolute right-2 top-2 bottom-2 bg-brand-orange hover:bg-brand-red disabled:bg-gray-600 text-white px-4 rounded-lg transition-colors flex items-center justify-center"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </form>
          
          {response && (
             <div className="mt-4 flex justify-end">
                <button 
                  onClick={() => {
                      setResponse(null);
                      setQuery('');
                      onRecommendations([]);
                  }}
                  className="text-xs text-gray-500 hover:text-white flex items-center gap-1"
                >
                    <X className="w-3 h-3" /> Clear Chat
                </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import {
  Sparkles,
  Search,
  ShoppingCart,
  Heart,
  Scale,
  Camera,
  Tag,
  Gift,
  DollarSign,
  Bot
} from 'lucide-react';
import { Product } from '../types';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  comparedProducts: Product[];
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenComparison: () => void;
  onOpenVisualSearch: () => void;
  onOpenDeals: () => void;
  onOpenGiftAdvisor: () => void;
  userBudget: number | null;
  onSetBudget: (budget: number | null) => void;
  activeView: 'explore' | 'chat';
  onViewChange: (view: 'explore' | 'chat') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  cartCount,
  cartTotal,
  wishlistCount,
  comparedProducts,
  onOpenCart,
  onOpenWishlist,
  onOpenComparison,
  onOpenVisualSearch,
  onOpenDeals,
  onOpenGiftAdvisor,
  userBudget,
  onSetBudget,
  activeView,
  onViewChange,
}) => {
  const [isEditingBudget, setIsEditingBudget] = React.useState(false);
  const [budgetValue, setBudgetValue] = React.useState(userBudget ? userBudget.toString() : '');

  const handleBudgetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(budgetValue);
    if (!isNaN(parsed) && parsed > 0) {
      onSetBudget(parsed);
    } else {
      onSetBudget(null);
    }
    setIsEditingBudget(false);
  };

  const budgetUsagePct = userBudget ? Math.min(100, (cartTotal / userBudget) * 100) : 0;
  const isOverBudget = userBudget ? cartTotal > userBudget : false;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200/90">
      {/* Top Banner with Budget & Status */}
      <div className="bg-black text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Agent Online: Gemini 3.7 Intelligence
            </span>
            <span className="hidden sm:inline text-neutral-600">•</span>
            <span className="hidden sm:inline text-neutral-300 text-[11px]">
              Live 14-Node Multi-Store Price Tracker Active
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Budget Tracker Pill */}
            {userBudget ? (
              <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3 py-0.5 rounded-full text-xs">
                <span className="text-neutral-400 text-[11px]">Budget Target:</span>
                <span className={`font-mono font-semibold ${isOverBudget ? 'text-rose-400' : 'text-emerald-400'}`}>
                  ${cartTotal.toFixed(0)} / ${userBudget.toFixed(0)}
                </span>
                <div className="w-12 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isOverBudget ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${budgetUsagePct}%` }}
                  />
                </div>
                <button
                  id="budget-edit-btn"
                  onClick={() => setIsEditingBudget(true)}
                  className="text-neutral-400 hover:text-white underline text-[11px] ml-1"
                >
                  Edit
                </button>
              </div>
            ) : (
              <button
                id="set-budget-btn"
                onClick={() => setIsEditingBudget(true)}
                className="flex items-center gap-1 text-neutral-300 hover:text-white text-xs bg-neutral-900 border border-neutral-800 px-2.5 py-0.5 rounded-full hover:bg-neutral-800 transition-colors"
              >
                <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                Set Shopping Budget
              </button>
            )}

            <button
              id="deals-radar-top-btn"
              onClick={onOpenDeals}
              className="flex items-center gap-1 text-amber-300 hover:text-amber-200 text-xs transition-colors font-medium"
            >
              <Tag className="w-3.5 h-3.5" />
              Deals Radar
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button
              id="brand-home-btn"
              onClick={() => onViewChange('explore')}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center shadow-md group-hover:bg-neutral-800 transition-colors">
                <Bot className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-gray-900">
                    ShopGenius
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-black text-white px-1.5 py-0.5 rounded-md">
                    BENTO
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 hidden sm:block">
                  AI Autonomous Shopping Agent
                </p>
              </div>
            </button>
          </div>

          {/* Search Input Bar */}
          <div className="flex-1 max-w-xl mx-2">
            <div className="relative">
              <input
                id="global-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products, brands, specs, or ask anything..."
                className="w-full pl-10 pr-24 py-2 bg-gray-50 border border-gray-200 rounded-2xl text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white transition-all"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              
              <button
                id="nav-visual-search-btn"
                onClick={onOpenVisualSearch}
                title="Search with photo or screenshot"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs bg-white text-gray-700 hover:text-black px-2.5 py-1 rounded-xl border border-gray-200 hover:border-gray-300 shadow-2xs transition-colors"
              >
                <Camera className="w-3.5 h-3.5 text-gray-500" />
                <span className="hidden md:inline text-[11px] font-semibold">Snap Search</span>
              </button>
            </div>
          </div>

          {/* Actions & Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* View Switch: Explore vs Agent Chat */}
            <div className="hidden lg:flex items-center p-1 bg-gray-100 rounded-2xl border border-gray-200/80">
              <button
                id="view-explore-btn"
                onClick={() => onViewChange('explore')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                  activeView === 'explore'
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Bento Matrix
              </button>
              <button
                id="view-chat-btn"
                onClick={() => onViewChange('chat')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                  activeView === 'chat'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                AI Copilot
              </button>
            </div>

            {/* Gift Advisor Button */}
            <button
              id="nav-gift-advisor-btn"
              onClick={onOpenGiftAdvisor}
              className="p-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-2xl transition-colors hidden sm:flex items-center justify-center relative"
              title="Gift Finder Advisor"
            >
              <Gift className="w-5 h-5 text-purple-600" />
            </button>

            {/* Comparison Drawer Button */}
            <button
              id="nav-comparison-btn"
              onClick={onOpenComparison}
              className={`p-2 rounded-2xl transition-colors relative ${
                comparedProducts.length > 0
                  ? 'text-white bg-black hover:bg-neutral-800 shadow-xs'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
              title="Compare Selected Products"
            >
              <Scale className="w-5 h-5" />
              {comparedProducts.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-black font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                  {comparedProducts.length}
                </span>
              )}
            </button>

            {/* Wishlist Button */}
            <button
              id="nav-wishlist-btn"
              onClick={onOpenWishlist}
              className="p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-2xl transition-colors relative"
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Smart Cart Button */}
            <button
              id="nav-cart-btn"
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-black hover:bg-neutral-800 text-white px-4 py-2 rounded-2xl font-semibold text-xs shadow-xs transition-all relative"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline font-mono">
                ${cartTotal.toFixed(2)}
              </span>
              {cartCount > 0 && (
                <span className="bg-amber-400 text-black font-bold text-[10px] px-1.5 py-0.2 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Budget Edit Modal / Popover */}
      {isEditingBudget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-neutral-200">
            <h3 className="font-semibold text-lg text-neutral-900 mb-1">
              Set Shopping Budget Target
            </h3>
            <p className="text-xs text-neutral-600 mb-4">
              ShopGenius will monitor your basket, alert you when approaching the limit, and recommend budget swaps.
            </p>
            <form onSubmit={handleBudgetSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Budget in USD ($)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 text-sm font-semibold">
                    $
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="e.g. 500"
                    value={budgetValue}
                    onChange={(e) => setBudgetValue(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 border border-neutral-300 rounded-lg text-sm focus:ring-2 focus:ring-neutral-900 focus:outline-none"
                    autoFocus
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onSetBudget(null);
                    setIsEditingBudget(false);
                  }}
                  className="px-3 py-1.5 text-xs text-neutral-600 hover:text-neutral-900 font-medium"
                >
                  Clear Budget
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingBudget(false)}
                  className="px-3 py-1.5 text-xs text-neutral-600 hover:bg-neutral-100 rounded-lg font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs bg-neutral-900 text-white rounded-lg font-medium hover:bg-neutral-800"
                >
                  Save Budget
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};

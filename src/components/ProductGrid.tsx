import React, { useState, useMemo } from 'react';
import {
  SlidersHorizontal,
  Sparkles,
  ArrowUpDown,
  Check,
  RotateCcw,
  Tag,
  Gift,
  Camera,
  Bot,
  TrendingDown,
  Activity,
  ShieldCheck,
  ArrowUpRight,
  Bell,
  Clock,
  Layers,
  Store,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { ProductCard } from './ProductCard';
import { Product, FilterState } from '../types';
import { CATEGORIES, POPULAR_PROMPTS } from '../data/mockProducts';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  cartItemIds: string[];
  cartQuantities: Record<string, number>;
  onToggleCompare: (product: Product) => void;
  comparedProductIds: string[];
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onSelectProduct: (product: Product) => void;
  onAskAgentAboutProduct: (product: Product) => void;
  onSelectPrompt: (prompt: string) => void;
  onOpenVisualSearch: () => void;
  onOpenDeals: () => void;
  onOpenGiftAdvisor: () => void;
  searchQuery: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onAddToCart,
  cartItemIds,
  cartQuantities,
  onToggleCompare,
  comparedProductIds,
  onToggleWishlist,
  wishlistIds,
  onSelectProduct,
  onAskAgentAboutProduct,
  onSelectPrompt,
  onOpenVisualSearch,
  onOpenDeals,
  onOpenGiftAdvisor,
  searchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<FilterState['sortBy']>('recommended');
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(2000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [localSearch, setLocalSearch] = useState('');
  const [priceAlertActive, setPriceAlertActive] = useState(false);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = p.title.toLowerCase().includes(q);
          const matchesBrand = p.brand.toLowerCase().includes(q);
          const matchesCat = p.category.toLowerCase().includes(q);
          const matchesTags = p.tags?.some((t) => t.toLowerCase().includes(q));
          if (!matchesTitle && !matchesBrand && !matchesCat && !matchesTags) return false;
        }

        // Category
        if (selectedCategory !== 'All' && p.category !== selectedCategory) {
          return false;
        }

        // Price
        if (p.price > maxPriceFilter) {
          return false;
        }

        // Stock
        if (inStockOnly && p.inStock === false) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'discount') return (b.discountPct || 0) - (a.discountPct || 0);
        return 0; // default 'recommended' preserves catalog curated order
      });
  }, [products, searchQuery, selectedCategory, maxPriceFilter, inStockOnly, sortBy]);

  // Featured spotlight product (top discount or match)
  const spotlightProduct = products[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* 🍱 PRIMARY BENTO GRID HERO & INTELLIGENCE MATRIX 🍱 */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-5">
        
        {/* Bento Tile 1: Sourcing & Autonomous Search (Col Span 7) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white text-[11px] font-semibold tracking-wide shadow-xs">
                <Bot className="w-3.5 h-3.5 text-amber-400" />
                ShopGenius Agent v3.7
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium text-[11px] border border-emerald-200/70">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Live Intelligence
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 mb-2">
              What are you sourcing today?
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mb-6 leading-relaxed max-w-xl">
              Autonomous agent aggregates 14 verified retail nodes, scans authenticated inventory, predicts price dips, and cross-compares technical specs.
            </p>

            {/* In-Card Agent Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (localSearch.trim()) {
                  onSelectPrompt(localSearch.trim());
                  setLocalSearch('');
                }
              }}
              className="relative mb-4 flex items-center"
            >
              <input
                id="bento-hero-search-input"
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Ask agent: 'Find ergonomic chair with lumbar support under $600'..."
                className="w-full bg-gray-50/90 border border-gray-200 rounded-2xl py-3.5 pl-4 pr-32 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white transition-all shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-black hover:bg-gray-800 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Ask Agent</span>
              </button>
            </form>

            {/* Quick Prompt Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mr-1">
                Trending:
              </span>
              {POPULAR_PROMPTS.slice(0, 4).map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectPrompt(prompt)}
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] font-medium rounded-full transition-colors truncate max-w-[200px]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Action Dock at bottom of tile */}
          <div className="pt-6 mt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenVisualSearch}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold transition-colors"
              >
                <Camera className="w-3.5 h-3.5 text-gray-600" />
                <span>Snap &amp; Shop</span>
              </button>

              <button
                onClick={onOpenDeals}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/60 text-xs font-semibold transition-colors"
              >
                <Tag className="w-3.5 h-3.5 text-amber-600" />
                <span>Deals Radar</span>
              </button>

              <button
                onClick={onOpenGiftAdvisor}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200/60 text-xs font-semibold transition-colors"
              >
                <Gift className="w-3.5 h-3.5 text-purple-600" />
                <span>Gift Finder</span>
              </button>
            </div>

            <span className="text-[11px] text-gray-400 font-mono">
              Auto-Refreshing: 60s
            </span>
          </div>
        </div>

        {/* Bento Tile 2: Live Agent Telemetry & Processing (Col Span 5 - Pitch Black) */}
        <div className="lg:col-span-5 bg-black rounded-3xl p-6 sm:p-7 text-white shadow-xl flex flex-col justify-between border border-neutral-900 relative overflow-hidden">
          {/* Top Ambient Glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                  Agent Progress / LIVE
                </span>
              </div>
              <span className="text-[10px] font-mono bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded-md border border-neutral-700">
                14 Stores Synced
              </span>
            </div>

            {/* Agent Live Checklist */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2.5 text-xs text-neutral-300 bg-neutral-900/80 p-2.5 rounded-xl border border-neutral-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-medium truncate">Aggregating live stock across 14 verified retail nodes</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-neutral-300 bg-neutral-900/80 p-2.5 rounded-xl border border-neutral-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-medium truncate">Validating authenticity, return policy &amp; warranty</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-neutral-200 bg-neutral-900/80 p-2.5 rounded-xl border border-neutral-800">
                <div className="w-4 h-4 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin shrink-0" />
                <span className="font-medium truncate">Calculating landed cost including coupon discount</span>
              </div>
            </div>

            {/* Live Pricing Ticker */}
            <div className="bg-neutral-900/90 rounded-2xl p-3.5 border border-neutral-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-400 block font-medium">
                  Current Top Arbitrage Match
                </span>
                <span className="text-xs font-semibold text-white truncate max-w-[200px] block">
                  Sony WH-1000XM5
                </span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold font-mono text-emerald-400 block">
                  $279.99
                </span>
                <span className="text-[10px] text-neutral-400 line-through">
                  $399.99 (-30%)
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs">
            <span className="text-neutral-400 text-[11px]">
              AI Decision Engine: Ready
            </span>
            <button
              onClick={onOpenDeals}
              className="text-amber-400 hover:text-amber-300 text-xs font-semibold flex items-center gap-1 group"
            >
              <span>View Deals Radar</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bento Tile 3: Top Spotlight AI Recommendation (Col Span 4) */}
        {spotlightProduct && (
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-gray-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                  TOP MATCH: 98%
                </span>
                <span className="text-xs text-gray-400 font-mono">
                  {spotlightProduct.retailer}
                </span>
              </div>

              <div className="aspect-16/10 bg-gray-50 rounded-2xl overflow-hidden mb-4 p-2 cursor-pointer" onClick={() => onSelectProduct(spotlightProduct)}>
                <img
                  src={spotlightProduct.imageUrl}
                  alt={spotlightProduct.title}
                  className="w-full h-full object-cover rounded-xl hover:scale-105 transition-transform duration-300"
                />
              </div>

              <h3
                onClick={() => onSelectProduct(spotlightProduct)}
                className="font-bold text-gray-900 text-sm leading-snug line-clamp-2 hover:text-gray-600 cursor-pointer mb-1.5"
              >
                {spotlightProduct.title}
              </h3>

              <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                {spotlightProduct.whyRecommended || 'Verified top-rated selection with superior build quality and performance.'}
              </p>
            </div>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-lg font-bold font-mono text-gray-900">
                  ${spotlightProduct.price.toFixed(2)}
                </span>
                {spotlightProduct.originalPrice && (
                  <span className="text-xs text-gray-400 line-through ml-2 font-mono">
                    ${spotlightProduct.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <button
                onClick={() => onAddToCart(spotlightProduct)}
                className="px-3.5 py-2 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors"
              >
                {cartItemIds.includes(spotlightProduct.id) ? 'In Cart' : 'Quick Add'}
              </button>
            </div>
          </div>
        )}

        {/* Bento Tile 4: Historical Price Trends & Deal Velocity (Col Span 5) */}
        <div className="lg:col-span-5 bg-[#F2F4F7] rounded-3xl p-6 border border-gray-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                Historical Price Trends
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-[10px]">
                <TrendingDown className="w-3 h-3" />
                Seasonal Low
              </span>
            </div>

            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              Price index across consumer electronics is currently <strong>14.2% below the 90-day moving average</strong>. AI advises purchasing high-demand electronics now.
            </p>

            {/* 6-Month Price Trend Bar Indicator */}
            <div className="bg-white rounded-2xl p-4 border border-gray-200/70 mb-3 shadow-2xs">
              <div className="flex items-end justify-between gap-2 h-16 pt-2">
                {[
                  { month: 'Oct', price: '$420', height: '90%' },
                  { month: 'Nov', price: '$399', height: '80%' },
                  { month: 'Dec', price: '$380', height: '75%' },
                  { month: 'Jan', price: '$350', height: '60%' },
                  { month: 'Feb', price: '$310', height: '45%' },
                  { month: 'Current', price: '$279', height: '35%', active: true },
                ].map((bar, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group cursor-pointer">
                    <div
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        bar.active ? 'bg-black group-hover:bg-gray-800' : 'bg-gray-200 group-hover:bg-gray-300'
                      }`}
                      style={{ height: bar.height }}
                      title={`${bar.month}: ${bar.price}`}
                    />
                    <span className={`text-[10px] ${bar.active ? 'font-bold text-gray-900' : 'text-gray-400'}`}>
                      {bar.month}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setPriceAlertActive(!priceAlertActive)}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition-colors ${
                priceAlertActive
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>{priceAlertActive ? 'Price Alert Active' : 'Set Price Drop Alert'}</span>
            </button>

            <span className="text-[11px] text-gray-400 font-mono">
              Confidence: 94.8%
            </span>
          </div>
        </div>

        {/* Bento Tile 5: Live Telemetry & Metrics (Col Span 3) */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          {/* Mini Stat 1 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200/90 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-gray-900 font-mono block leading-none">
                4 Active
              </span>
              <span className="text-[11px] text-gray-500 font-medium">
                Live Price Trackers
              </span>
            </div>
          </div>

          {/* Mini Stat 2 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200/90 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <TrendingDown className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-gray-900 font-mono block leading-none">
                $1,240.50
              </span>
              <span className="text-[11px] text-gray-500 font-medium">
                Total Saved with AI
              </span>
            </div>
          </div>

          {/* Mini Stat 3 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200/90 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-gray-900 font-mono block leading-none">
                14 Nodes
              </span>
              <span className="text-[11px] text-gray-500 font-medium">
                Verified Marketplaces
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* 🏷️ CATALOG EXPLORATION & FILTER BENTO CONTROLS 🏷️ */}
      <div className="bg-white rounded-3xl p-5 border border-gray-200/90 shadow-sm space-y-4">
        {/* Category Pills & Sort/Filter Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Category Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-black text-white shadow-xs'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort & Filter Controls */}
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <div className="relative flex items-center">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as FilterState['sortBy'])}
                className="text-xs bg-gray-50 border border-gray-200 text-gray-800 pl-3.5 pr-8 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-black cursor-pointer font-semibold"
              >
                <option value="recommended">AI Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Biggest Discount %</option>
              </select>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                showFilters || maxPriceFilter < 2000 || inStockOnly
                  ? 'bg-black text-white border-black'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
              }`}
              title="Toggle filter drawer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>

        {/* Filter Drawer / Accordion */}
        {showFilters && (
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs animate-in fade-in duration-150">
            <div>
              <label className="font-bold text-gray-800 block mb-1.5">
                Max Price: ${maxPriceFilter}
              </label>
              <input
                type="range"
                min="50"
                max="2000"
                step="50"
                value={maxPriceFilter}
                onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-mono">
                <span>$50</span>
                <span>$1,000</span>
                <span>$2,000+</span>
              </div>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-2.5 cursor-pointer font-semibold text-gray-800">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded border-gray-300 text-black focus:ring-black w-4 h-4"
                />
                <span>In-Stock Items Only</span>
              </label>
            </div>

            <div className="flex items-center justify-end">
              <button
                onClick={() => {
                  setMaxPriceFilter(2000);
                  setInStockOnly(false);
                  setSelectedCategory('All');
                }}
                className="flex items-center gap-1 text-xs text-gray-600 hover:text-black font-semibold underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset all filters
              </button>
            </div>
          </div>
        )}

        {/* Results Metadata */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-1 border-t border-gray-100">
          <span>
            Showing <strong className="text-gray-900">{filteredProducts.length}</strong> authenticated products
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </span>
          <span className="font-mono text-[11px] text-gray-400">
            Node latency: 42ms
          </span>
        </div>
      </div>

      {/* 📦 BENTO PRODUCT GRID 📦 */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-3">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-gray-900 mb-1">
            No products matched your exact filters
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mb-4">
            Try adjusting your search query, or ask ShopGenius to find custom alternatives online.
          </p>
          <button
            onClick={() => onSelectPrompt(`Find ${searchQuery || 'top trending products'}`)}
            className="px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs"
          >
            <Bot className="w-4 h-4 text-amber-400" />
            <span>Ask ShopGenius to Find Options</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              isInCart={cartItemIds.includes(product.id)}
              cartQuantity={cartQuantities[product.id] || 0}
              onToggleCompare={onToggleCompare}
              isCompared={comparedProductIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(product.id)}
              onSelectProduct={onSelectProduct}
              onAskAgentAboutProduct={onAskAgentAboutProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
};


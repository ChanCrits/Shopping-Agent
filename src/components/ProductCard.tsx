import React from 'react';
import {
  Star,
  Plus,
  Check,
  Scale,
  Heart,
  Sparkles,
  Info,
  ExternalLink,
  ShieldCheck,
  TrendingDown
} from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
  cartQuantity?: number;
  onToggleCompare: (product: Product) => void;
  isCompared: boolean;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onSelectProduct: (product: Product) => void;
  onAskAgentAboutProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  isInCart,
  cartQuantity = 0,
  onToggleCompare,
  isCompared,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct,
  onAskAgentAboutProduct,
}) => {
  return (
    <div
      id={`product-card-${product.id}`}
      className="group bg-white rounded-3xl border border-gray-200/90 hover:border-gray-300 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative"
    >
      {/* Top Badges & Actions Overlay */}
      <div className="relative aspect-4/3 bg-gray-50 overflow-hidden cursor-pointer p-3.5" onClick={() => onSelectProduct(product)}>
        <div className="w-full h-full rounded-2xl overflow-hidden relative bg-neutral-100">
          <img
            src={product.imageUrl}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        {/* Top Badges */}
        <div className="absolute top-5 left-5 flex flex-col gap-1.5 z-10">
          {product.bestFor && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/90 text-amber-300 font-medium text-[10px] tracking-wide backdrop-blur-md shadow-xs">
              <Sparkles className="w-3 h-3 text-amber-400" />
              {product.bestFor}
            </span>
          )}

          {product.discountPct && product.discountPct > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-white font-bold text-[10px] tracking-wide shadow-xs">
              <TrendingDown className="w-3 h-3" />
              {product.discountPct}% OFF
            </span>
          )}
        </div>

        {/* Top Right Quick Actions */}
        <div className="absolute top-5 right-5 flex flex-col gap-1.5 z-10">
          <button
            id={`wishlist-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
              isWishlisted
                ? 'bg-rose-500 text-white shadow-sm scale-105'
                : 'bg-white/90 hover:bg-white text-gray-700 shadow-sm hover:scale-105'
            }`}
            title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            id={`compare-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(product);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
              isCompared
                ? 'bg-black text-white font-bold shadow-sm scale-105'
                : 'bg-white/90 hover:bg-white text-gray-700 shadow-sm hover:scale-105'
            }`}
            title={isCompared ? "Remove from comparison" : "Add to compare"}
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>

        {/* Retailer Tag */}
        {product.retailer && (
          <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md text-gray-700 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-gray-200 shadow-2xs">
            {product.retailer}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
            <span className="font-semibold text-gray-400 uppercase tracking-widest text-[10px]">
              {product.brand}
            </span>
            <span className="text-[11px] text-gray-500">{product.category}</span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onSelectProduct(product)}
            className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 hover:text-gray-600 cursor-pointer mb-2.5 transition-colors"
          >
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-xs font-bold text-gray-900 ml-1">
                {product.rating}
              </span>
            </div>
            <span className="text-[11px] text-gray-400">
              ({product.reviewCount.toLocaleString()} reviews)
            </span>
          </div>

          {/* Why Recommended Snippet */}
          {product.whyRecommended && (
            <div className="bg-gray-50 border border-gray-200/70 rounded-2xl p-2.5 mb-3.5">
              <div className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                <p className="text-[11px] text-gray-600 line-clamp-2 leading-relaxed">
                  <strong className="text-gray-900 font-medium">AI Insight:</strong> {product.whyRecommended}
                </p>
              </div>
            </div>
          )}

          {/* Key Feature Bullets */}
          {product.keyFeatures && product.keyFeatures.length > 0 && (
            <ul className="text-[11px] text-gray-500 space-y-1 mb-3">
              {product.keyFeatures.slice(0, 2).map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-300 shrink-0"></span>
                  <span className="truncate">{feat}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Pricing & CTA Row */}
        <div className="pt-3 border-t border-gray-100 mt-2">
          <div className="flex items-baseline justify-between mb-3.5">
            <div>
              <span className="text-xl font-bold text-gray-900 font-mono tracking-tight">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-gray-400 line-through ml-2">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            {product.inStock !== false ? (
              <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200/60">
                <ShieldCheck className="w-3 h-3" /> In Stock
              </span>
            ) : (
              <span className="text-[10px] font-semibold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200/60">
                Backordered
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              id={`ask-agent-btn-${product.id}`}
              onClick={() => onAskAgentAboutProduct(product)}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold transition-colors"
              title="Consult AI about this item"
            >
              <Sparkles className="w-3.5 h-3.5 text-gray-600" />
              <span>Ask Agent</span>
            </button>

            <button
              id={`add-cart-btn-${product.id}`}
              onClick={() => onAddToCart(product)}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                isInCart
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                  : 'bg-black hover:bg-gray-800 text-white shadow-sm'
              }`}
            >
              {isInCart ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added {cartQuantity > 1 ? `(${cartQuantity})` : ''}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

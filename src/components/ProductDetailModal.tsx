import React from 'react';
import {
  X,
  Star,
  Plus,
  Check,
  Scale,
  Heart,
  Sparkles,
  ShieldCheck,
  TrendingDown,
  ExternalLink,
  ThumbsUp,
  ThumbsDown,
  CheckCircle2,
  Calendar,
  Layers
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
  cartQuantity?: number;
  onToggleCompare: (product: Product) => void;
  isCompared: boolean;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onAskAgentAboutProduct: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isInCart,
  cartQuantity = 0,
  onToggleCompare,
  isCompared,
  onToggleWishlist,
  isWishlisted,
  onAskAgentAboutProduct,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-gray-200/90 overflow-hidden my-8 relative animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          id="modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-2xl bg-white/90 hover:bg-white text-gray-700 hover:text-black flex items-center justify-center shadow-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Media Column */}
          <div className="p-6 bg-gray-50 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-200/90">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-2xs mb-4">
              <img
                src={product.imageUrl}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {product.discountPct && product.discountPct > 0 && (
                <div className="absolute top-3 left-3 bg-emerald-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-xl shadow-xs flex items-center gap-1">
                  <TrendingDown className="w-3.5 h-3.5" />
                  {product.discountPct}% OFF Current Retail
                </div>
              )}
            </div>

            {/* Price History Snapshot */}
            {product.priceHistory && product.priceHistory.length > 0 && (
              <div className="bg-white p-3.5 rounded-2xl border border-gray-200 shadow-2xs">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-gray-900 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-500" />
                    Price Trend Radar
                  </span>
                  <span className="text-[11px] text-emerald-600 font-semibold">
                    At 4-Month Low
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2 h-14 pt-2">
                  {product.priceHistory.map((item, idx) => {
                    const max = Math.max(...product.priceHistory!.map((p) => p.price));
                    const min = Math.min(...product.priceHistory!.map((p) => p.price));
                    const heightPct = Math.max(20, ((item.price - min * 0.8) / (max - min * 0.8 || 1)) * 100);

                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-[9px] font-mono text-neutral-600 font-semibold">
                          ${item.price.toFixed(0)}
                        </span>
                        <div className="w-full bg-neutral-100 rounded-t h-8 flex items-end">
                          <div
                            className={`w-full rounded-t transition-all ${
                              idx === product.priceHistory!.length - 1
                                ? 'bg-emerald-500'
                                : 'bg-neutral-400'
                            }`}
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span className="text-[9px] text-neutral-400 truncate w-full text-center">
                          {item.date.split(' ')[0]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Details & AI Analysis Column */}
          <div className="p-6 flex flex-col justify-between max-h-[80vh] overflow-y-auto">
            <div>
              {/* Category & Brand Header */}
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-1">
                <span className="font-semibold text-neutral-900 uppercase tracking-wider text-[11px]">
                  {product.brand}
                </span>
                <span className="bg-neutral-100 px-2 py-0.5 rounded text-neutral-600 font-medium">
                  {product.category}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-lg font-bold text-neutral-900 leading-snug mb-2 font-serif">
                {product.title}
              </h2>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold text-neutral-900 ml-1">
                    {product.rating}
                  </span>
                </div>
                <span className="text-xs text-neutral-400">
                  ({product.reviewCount.toLocaleString()} verified reviews)
                </span>
                {product.retailer && (
                  <span className="text-xs font-medium text-neutral-600 ml-auto">
                    Sold by {product.retailer}
                  </span>
                )}
              </div>

              {/* Price Banner */}
              <div className="flex items-baseline gap-2 p-3 bg-neutral-50 rounded-xl mb-4 border border-neutral-200/60">
                <span className="text-2xl font-bold text-neutral-950 font-mono">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-neutral-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
                {product.discountPct && (
                  <span className="text-xs text-emerald-600 font-semibold ml-auto">
                    Save ${(product.originalPrice! - product.price).toFixed(2)} ({product.discountPct}%)
                  </span>
                )}
              </div>

              {/* AI Shopper Summary */}
              {product.whyRecommended && (
                <div className="bg-neutral-900 text-white rounded-xl p-3.5 mb-4 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    ShopGenius Evaluation
                  </div>
                  <p className="text-xs text-neutral-200 leading-relaxed">
                    {product.whyRecommended}
                  </p>
                </div>
              )}

              {/* Pros & Cons Grid */}
              {(product.pros || product.cons) && (
                <div className="grid grid-cols-2 gap-2.5 mb-4">
                  {product.pros && product.pros.length > 0 && (
                    <div className="bg-emerald-50 border border-emerald-200/70 rounded-xl p-2.5">
                      <div className="flex items-center gap-1 text-xs font-semibold text-emerald-900 mb-1.5">
                        <ThumbsUp className="w-3.5 h-3.5 text-emerald-600" />
                        Key Advantages
                      </div>
                      <ul className="text-[11px] text-emerald-950 space-y-1">
                        {product.pros.map((p, idx) => (
                          <li key={idx} className="flex items-start gap-1">
                            <span className="text-emerald-500 font-bold">•</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {product.cons && product.cons.length > 0 && (
                    <div className="bg-amber-50 border border-amber-200/70 rounded-xl p-2.5">
                      <div className="flex items-center gap-1 text-xs font-semibold text-amber-900 mb-1.5">
                        <ThumbsDown className="w-3.5 h-3.5 text-amber-600" />
                        Considerations
                      </div>
                      <ul className="text-[11px] text-amber-950 space-y-1">
                        {product.cons.map((c, idx) => (
                          <li key={idx} className="flex items-start gap-1">
                            <span className="text-amber-500 font-bold">•</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Technical Specifications */}
              {product.specs && Object.keys(product.specs).length > 0 && (
                <div className="border border-gray-200 rounded-2xl p-3 mb-4 bg-gray-50/50">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-900 mb-2">
                    <Layers className="w-3.5 h-3.5 text-gray-500" />
                    Verified Technical Specifications
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs">
                    {Object.entries(product.specs).map(([key, val]) => (
                      <div key={key} className="flex justify-between py-1 border-b border-gray-100 last:border-0">
                        <span className="text-gray-500">{key}:</span>
                        <span className="font-semibold text-gray-900 text-right truncate ml-2">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Action Controls */}
            <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center gap-2">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  id="modal-wishlist-toggle"
                  onClick={() => onToggleWishlist(product)}
                  className={`p-2.5 rounded-2xl border flex items-center justify-center transition-colors ${
                    isWishlisted
                      ? 'bg-rose-50 border-rose-300 text-rose-600'
                      : 'bg-white border-gray-300 hover:bg-gray-50 text-gray-700'
                  }`}
                  title={isWishlisted ? 'Saved in wishlist' : 'Save to wishlist'}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                <button
                  id="modal-compare-toggle"
                  onClick={() => onToggleCompare(product)}
                  className={`px-3.5 py-2.5 rounded-2xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    isCompared
                      ? 'bg-amber-400 text-black border-amber-500 font-bold'
                      : 'bg-white border-gray-300 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <Scale className="w-4 h-4" />
                  <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                </button>
              </div>

              <button
                id="modal-ask-agent-btn"
                onClick={() => {
                  onClose();
                  onAskAgentAboutProduct(product);
                }}
                className="w-full sm:flex-1 py-2.5 px-3 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Consult Agent</span>
              </button>

              <button
                id="modal-add-cart-btn"
                onClick={() => onAddToCart(product)}
                className={`w-full sm:flex-1 py-2.5 px-4 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs ${
                  isInCart
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-black hover:bg-neutral-800 text-white'
                }`}
              >
                {isInCart ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>In Cart {cartQuantity > 1 ? `(${cartQuantity})` : ''}</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Basket</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

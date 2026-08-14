import React from 'react';
import {
  X,
  Heart,
  ShoppingCart,
  Trash2,
  Plus,
  Check,
  Star,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { Product } from '../types';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  cartItemIds: string[];
  onSelectProduct: (product: Product) => void;
  onAskAgentAboutProduct: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
  cartItemIds,
  onSelectProduct,
  onAskAgentAboutProduct,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-gray-200/90 overflow-hidden my-6 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-black text-white flex items-center justify-between border-b border-neutral-900">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-neutral-900 text-rose-400 flex items-center justify-center">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h2 className="font-bold text-base tracking-tight">Saved Wishlist</h2>
              <p className="text-xs text-neutral-400">
                {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved for later
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-xl hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto p-6">
          {wishlist.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-400 flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-semibold text-neutral-800 mb-1">
                Your Wishlist is Empty
              </h3>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                Save your favorite products while browsing or asking the AI assistant to track them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wishlist.map((prod) => {
                const inCart = cartItemIds.includes(prod.id);
                return (
                  <div
                    key={prod.id}
                    className="bg-neutral-50 rounded-xl border border-neutral-200 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex gap-3 mb-3">
                        <img
                          src={prod.imageUrl}
                          alt={prod.title}
                          referrerPolicy="no-referrer"
                          onClick={() => onSelectProduct(prod)}
                          className="w-20 h-20 rounded-lg object-cover bg-white cursor-pointer shrink-0 border border-neutral-200"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-semibold uppercase text-neutral-500 block">
                            {prod.brand}
                          </span>
                          <h4
                            onClick={() => onSelectProduct(prod)}
                            className="text-xs font-semibold text-neutral-900 line-clamp-2 hover:text-neutral-700 cursor-pointer"
                          >
                            {prod.title}
                          </h4>
                          <div className="text-sm font-bold text-neutral-950 font-mono my-1">
                            ${prod.price.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-neutral-200">
                      <button
                        onClick={() => onRemoveFromWishlist(prod.id)}
                        className="p-2 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Remove from wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => {
                          onClose();
                          onAskAgentAboutProduct(prod);
                        }}
                        className="p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
                        title="Ask AI"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span className="text-[11px]">Ask</span>
                      </button>

                      <button
                        onClick={() => onAddToCart(prod)}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                          inCart
                            ? 'bg-emerald-600 text-white'
                            : 'bg-neutral-900 hover:bg-neutral-800 text-white shadow-xs'
                        }`}
                      >
                        {inCart ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        {inCart ? 'In Cart' : 'Move to Cart'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

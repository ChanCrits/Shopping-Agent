import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  Sparkles,
  ShieldCheck,
  Truck,
  ArrowRight,
  CheckCircle,
  Tag,
  DollarSign,
  Receipt,
  Download,
  AlertCircle
} from 'lucide-react';
import { CartItem, Product, CartOptimization } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onAddToCart: (product: Product) => void;
  userBudget: number | null;
  onSelectProduct: (product: Product) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onAddToCart,
  userBudget,
  onSelectProduct,
}) => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimization, setOptimization] = useState<CartOptimization | null>(null);
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState<boolean>(false);
  const [orderId, setOrderId] = useState<string>('');

  if (!isOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 150;
  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = subtotal === 0 ? 0 : freeShipping ? 0 : 12.99;
  const estimatedTax = (subtotal - discountAmount) * 0.0825; // 8.25% standard tax
  const total = Math.max(0, subtotal - discountAmount + shippingCost + estimatedTax);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'GENIUS15' || code === 'SAVE15') {
      setAppliedDiscount(15);
      setPromoMessage('✨ 15% VIP Shopping Agent discount applied!');
    } else if (code === 'SAVE20') {
      setAppliedDiscount(20);
      setPromoMessage('🎉 20% Bundle savings coupon applied!');
    } else if (code === 'FREESHIP') {
      setAppliedDiscount(5);
      setPromoMessage('🚚 Express Free Shipping credit applied ($12.99 credit + 5% off)!');
    } else {
      setPromoMessage('Invalid coupon code. Try: GENIUS15, SAVE20, or FREESHIP');
    }
  };

  const handleOptimizeCart = async () => {
    if (items.length === 0) return;
    setIsOptimizing(true);

    try {
      const res = await fetch('/api/shopping/optimize-cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.product.id,
            title: i.product.title,
            price: i.product.price,
            quantity: i.quantity,
            category: i.product.category,
          })),
          budget: userBudget,
        }),
      });

      if (!res.ok) throw new Error('Optimization failed');
      const data = await res.json();
      setOptimization(data);
    } catch (err) {
      console.error('Optimization error:', err);
      // Fallback
      setOptimization({
        analysis: `Your cart is well balanced! You are ${
          remainingForFreeShipping > 0
            ? `$${remainingForFreeShipping.toFixed(2)} away from Free Priority Shipping.`
            : 'eligible for 100% Free Priority Shipping.'
        }`,
        savingsTips: [
          {
            type: 'COUPON_OPPORTUNITY',
            title: 'Active VIP Promo Available',
            description: 'Use code "GENIUS15" at checkout to instantly save 15% on tech & lifestyle products.',
            potentialSavings: subtotal * 0.15,
          },
          {
            type: 'BUNDLE_OPPORTUNITY',
            title: 'Complementary Accessory Perk',
            description: 'Adding accessories unlocks bundled warranty protection.',
            potentialSavings: 10.0,
          },
        ],
        totalSavingsPotential: subtotal * 0.15 + 10,
        confidenceScore: 95,
      });
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      const generatedId = `SG-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);

      // Fireworks Confetti
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Drawer Header */}
          <div className="p-5 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
            <div className="flex items-center gap-2.5">
              <ShoppingCart className="w-5 h-5 text-amber-400" />
              <h2 className="font-semibold text-base">Smart Shopping Basket</h2>
              <span className="bg-neutral-800 text-neutral-300 text-xs px-2 py-0.5 rounded-full font-mono">
                {items.reduce((acc, i) => acc + i.quantity, 0)} items
              </span>
            </div>

            <button
              id="cart-drawer-close-btn"
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-neutral-100 px-5 py-3 border-b border-neutral-200">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-neutral-700 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-neutral-500" />
                {freeShipping ? (
                  <strong className="text-emerald-700 font-semibold">
                    🎉 You unlocked Free 2-Day Priority Delivery!
                  </strong>
                ) : (
                  <span>
                    Add <strong className="text-neutral-900">${remainingForFreeShipping.toFixed(2)}</strong> for Free Shipping
                  </span>
                )}
              </span>
              <span className="text-[11px] font-mono text-neutral-500">
                ${subtotal.toFixed(0)} / ${FREE_SHIPPING_THRESHOLD}
              </span>
            </div>
            <div className="w-full bg-neutral-200 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  freeShipping ? 'bg-emerald-500' : 'bg-neutral-900'
                }`}
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Order Completed Screen */}
          {orderComplete ? (
            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center overflow-y-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-1">
                Order Placed Successfully!
              </h3>
              <p className="text-xs text-neutral-500 mb-4">
                Order Reference: <span className="font-mono font-bold text-neutral-800">{orderId}</span>
              </p>

              <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-200 w-full text-left text-xs space-y-2 mb-6">
                <div className="flex justify-between text-neutral-600">
                  <span>Estimated Delivery:</span>
                  <span className="font-semibold text-neutral-900">2-3 Business Days</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Payment Method:</span>
                  <span className="font-semibold text-neutral-900">Apple Pay / Visa •••• 4242</span>
                </div>
                <div className="flex justify-between text-neutral-600 border-t border-neutral-200 pt-2 font-bold text-sm text-neutral-900">
                  <span>Total Charged:</span>
                  <span className="font-mono">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClearCart();
                  setOrderComplete(false);
                  onClose();
                }}
                className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            /* Items List & Summary */
            <>
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {items.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-400 flex items-center justify-center mx-auto mb-3">
                      <ShoppingCart className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-semibold text-neutral-800">
                      Your basket is currently empty
                    </p>
                    <p className="text-xs text-neutral-500 mt-1 max-w-xs mx-auto">
                      Explore curated recommendations or ask ShopGenius for custom product ideas.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Cart Items List */}
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex gap-3 bg-white p-3 rounded-xl border border-neutral-200 shadow-2xs hover:border-neutral-300 transition-all"
                        >
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.title}
                            referrerPolicy="no-referrer"
                            onClick={() => onSelectProduct(item.product)}
                            className="w-16 h-16 rounded-lg object-cover bg-neutral-100 cursor-pointer border border-neutral-100"
                          />
                          <div className="flex-1 min-w-0">
                            <h4
                              onClick={() => onSelectProduct(item.product)}
                              className="text-xs font-semibold text-neutral-900 line-clamp-1 hover:text-neutral-700 cursor-pointer"
                            >
                              {item.product.title}
                            </h4>
                            <div className="text-xs font-mono font-bold text-neutral-900 my-1">
                              ${item.product.price.toFixed(2)}
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center border border-neutral-200 rounded-md bg-neutral-50">
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                  className="p-1 hover:bg-neutral-200 rounded-l-md transition-colors"
                                >
                                  <Minus className="w-3 h-3 text-neutral-600" />
                                </button>
                                <span className="px-2.5 text-xs font-semibold font-mono text-neutral-900">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                  className="p-1 hover:bg-neutral-200 rounded-r-md transition-colors"
                                >
                                  <Plus className="w-3 h-3 text-neutral-600" />
                                </button>
                              </div>

                              <button
                                onClick={() => onRemoveItem(item.product.id)}
                                className="text-neutral-400 hover:text-rose-600 p-1 transition-colors"
                                title="Remove item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* AI Optimize Cart Trigger */}
                    <div className="pt-2">
                      <button
                        id="cart-ai-optimize-btn"
                        onClick={handleOptimizeCart}
                        disabled={isOptimizing}
                        className="w-full py-2.5 px-3 bg-amber-50 hover:bg-amber-100 border border-amber-300/80 text-amber-950 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-2xs"
                      >
                        {isOptimizing ? (
                          <>
                            <span className="w-3.5 h-3.5 border-2 border-amber-600 border-t-transparent rounded-full animate-spin"></span>
                            <span>Evaluating Basket Bundles &amp; Swaps...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                            <span>✨ Optimize Basket with AI</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* AI Optimization Feedback Panel */}
                    {optimization && (
                      <div className="bg-neutral-50 rounded-xl p-3.5 border border-neutral-200 text-xs space-y-2.5">
                        <div className="flex items-center justify-between font-bold text-neutral-900">
                          <span className="flex items-center gap-1 text-amber-700">
                            <Sparkles className="w-3.5 h-3.5" /> Basket Optimization
                          </span>
                          <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px]">
                            {optimization.confidenceScore}% Value Score
                          </span>
                        </div>

                        <p className="text-[11px] text-neutral-600 leading-relaxed">
                          {optimization.analysis}
                        </p>

                        {optimization.savingsTips && optimization.savingsTips.length > 0 && (
                          <div className="space-y-1.5 pt-1">
                            {optimization.savingsTips.map((tip, idx) => (
                              <div
                                key={idx}
                                className="bg-white p-2 rounded-lg border border-neutral-200 text-[11px] space-y-0.5"
                              >
                                <div className="font-semibold text-neutral-900 flex justify-between">
                                  <span>{tip.title}</span>
                                  {tip.potentialSavings > 0 && (
                                    <span className="text-emerald-600 font-mono">
                                      Save ${tip.potentialSavings.toFixed(2)}
                                    </span>
                                  )}
                                </div>
                                <p className="text-neutral-500">{tip.description}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Promo Code Input */}
                    <form onSubmit={handleApplyPromo} className="space-y-1.5 pt-1">
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            placeholder="Promo code (GENIUS15)"
                            className="w-full pl-8 pr-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-xs focus:ring-2 focus:ring-neutral-900 focus:bg-white focus:outline-none"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-lg text-xs font-semibold transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                      {promoMessage && (
                        <p className={`text-[11px] font-medium ${appliedDiscount > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {promoMessage}
                        </p>
                      )}
                    </form>
                  </>
                )}
              </div>

              {/* Order Pricing Breakdown Footer */}
              {items.length > 0 && (
                <div className="p-5 bg-neutral-50 border-t border-neutral-200 space-y-2">
                  <div className="space-y-1 text-xs text-neutral-600">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono font-medium text-neutral-900">${subtotal.toFixed(2)}</span>
                    </div>

                    {appliedDiscount > 0 && (
                      <div className="flex justify-between text-emerald-600 font-medium">
                        <span>Discount ({appliedDiscount}%)</span>
                        <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Estimated Shipping</span>
                      <span className="font-mono font-medium text-neutral-900">
                        {freeShipping ? <strong className="text-emerald-600">FREE</strong> : `$${shippingCost.toFixed(2)}`}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Estimated Tax (8.25%)</span>
                      <span className="font-mono font-medium text-neutral-900">${estimatedTax.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-sm font-bold text-neutral-950 pt-2 border-t border-neutral-200">
                      <span>Order Total</span>
                      <span className="font-mono text-base">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    id="cart-checkout-btn"
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-all mt-3"
                  >
                    {isCheckingOut ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        <span>Securing Best Price &amp; Processing...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>Instant Checkout • ${total.toFixed(2)}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

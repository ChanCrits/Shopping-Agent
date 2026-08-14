import React, { useState } from 'react';
import {
  X,
  Tag,
  TrendingDown,
  Bell,
  Sparkles,
  Copy,
  Check,
  Percent,
  Clock,
  ShieldCheck,
  Plus
} from 'lucide-react';
import { Product, PriceAlert } from '../types';

interface DealsRadarModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  cartItemIds: string[];
}

export const DealsRadarModal: React.FC<DealsRadarModalProps> = ({
  isOpen,
  onClose,
  products,
  onAddToCart,
  onSelectProduct,
  cartItemIds,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [targetAlertProduct, setTargetAlertProduct] = useState<string>('');
  const [targetPrice, setTargetPrice] = useState<string>('');
  const [alertEmail, setAlertEmail] = useState<string>('');
  const [alerts, setAlerts] = useState<PriceAlert[]>([
    {
      id: 'alert-1',
      productId: 'sony-wh1000xm5',
      productTitle: 'Sony WH-1000XM5 Wireless Headphones',
      currentPrice: 348.00,
      targetPrice: 320.00,
      email: 'shopper@example.com',
      active: true,
      createdAt: 'Today',
    }
  ]);
  const [alertSuccess, setAlertSuccess] = useState(false);

  if (!isOpen) return null;

  const deals = products.filter((p) => (p.discountPct && p.discountPct > 0) || (p.originalPrice && p.originalPrice > p.price));

  const coupons = [
    { code: 'GENIUS15', discount: '15% OFF', desc: 'Valid across Audio, Electronics & Accessories' },
    { code: 'SAVE20', discount: '20% OFF', desc: 'Applies to orders with 2 or more bundle items' },
    { code: 'FREESHIP', discount: 'FREE SHIPPING', desc: 'Waives $12.99 express shipping fee' },
  ];

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetAlertProduct || !targetPrice) return;

    const prod = products.find((p) => p.id === targetAlertProduct);
    if (!prod) return;

    const newAlert: PriceAlert = {
      id: `alert-${Date.now()}`,
      productId: prod.id,
      productTitle: prod.title,
      currentPrice: prod.price,
      targetPrice: parseFloat(targetPrice),
      email: alertEmail || 'shopper@example.com',
      active: true,
      createdAt: 'Just now',
    };

    setAlerts([newAlert, ...alerts]);
    setAlertSuccess(true);
    setTargetPrice('');
    setTimeout(() => setAlertSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-gray-200/90 overflow-hidden my-6 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-black text-white flex items-center justify-between border-b border-neutral-900">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-neutral-900 text-amber-400 flex items-center justify-center">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base tracking-tight">Deals Radar &amp; Price Drop Tracker</h2>
              <p className="text-xs text-neutral-400">
                Active promo codes, limited-time price drops &amp; automated target price alerts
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

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Coupon Codes Carousel */}
          <div>
            <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Percent className="w-3.5 h-3.5 text-neutral-700" />
              Verified Discount Codes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {coupons.map((coupon) => (
                <div
                  key={coupon.code}
                  className="bg-neutral-50 rounded-xl p-3.5 border border-dashed border-neutral-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono font-bold text-sm text-neutral-900">
                        {coupon.code}
                      </span>
                      <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-1.5 py-0.5 rounded">
                        {coupon.discount}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-500 line-clamp-2">
                      {coupon.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className="mt-2.5 w-full py-1.5 bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-800 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-neutral-500" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Active Price Drops Grid */}
          <div>
            <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <TrendingDown className="w-3.5 h-3.5 text-emerald-600" />
              Live Price Drops Detected by Agent ({deals.length})
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {deals.map((prod) => {
                const inCart = cartItemIds.includes(prod.id);
                return (
                  <div
                    key={prod.id}
                    className="bg-white rounded-xl border border-neutral-200 p-3 shadow-xs flex flex-col justify-between hover:shadow-md transition-all"
                  >
                    <div>
                      <div className="relative aspect-video bg-neutral-100 rounded-lg overflow-hidden mb-2">
                        <img
                          src={prod.imageUrl}
                          alt={prod.title}
                          referrerPolicy="no-referrer"
                          onClick={() => onSelectProduct(prod)}
                          className="w-full h-full object-cover cursor-pointer"
                        />
                        {prod.discountPct && (
                          <span className="absolute top-2 left-2 bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5 rounded shadow-xs">
                            {prod.discountPct}% OFF
                          </span>
                        )}
                      </div>

                      <h4
                        onClick={() => onSelectProduct(prod)}
                        className="text-xs font-semibold text-neutral-900 line-clamp-1 hover:text-neutral-700 cursor-pointer"
                      >
                        {prod.title}
                      </h4>

                      <div className="flex items-baseline gap-2 my-1">
                        <span className="text-sm font-bold font-mono text-neutral-900">
                          ${prod.price.toFixed(2)}
                        </span>
                        {prod.originalPrice && (
                          <span className="text-xs text-neutral-400 line-through">
                            ${prod.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => onAddToCart(prod)}
                      className={`w-full mt-2 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                        inCart
                          ? 'bg-emerald-600 text-white'
                          : 'bg-neutral-900 hover:bg-neutral-800 text-white shadow-xs'
                      }`}
                    >
                      {inCart ? (
                        <>
                          <Check className="w-3 h-3" /> In Cart
                        </>
                      ) : (
                        <>
                          <Plus className="w-3 h-3" /> Add Deal to Cart
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Set Price Drop Alert Form & History */}
          <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-200">
            <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-amber-500" />
              Set Automated Price Drop Alert
            </h3>
            <p className="text-xs text-neutral-500 mb-3">
              ShopGenius continually scans retail pricing across Amazon, Best Buy, and direct storefronts.
            </p>

            <form onSubmit={handleCreateAlert} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select
                value={targetAlertProduct}
                onChange={(e) => setTargetAlertProduct(e.target.value)}
                className="text-xs px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-900 focus:outline-none"
                required
              >
                <option value="">Select a product to track...</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} (${p.price.toFixed(2)})
                  </option>
                ))}
              </select>

              <input
                type="number"
                step="1"
                placeholder="Target price in $ (e.g. 300)"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="text-xs px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-900 focus:outline-none"
                required
              />

              <button
                type="submit"
                className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1 shadow-xs transition-colors"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Track Price Drop</span>
              </button>
            </form>

            {alertSuccess && (
              <p className="text-xs text-emerald-600 font-medium mt-2">
                ✓ Price drop tracker successfully activated! You will receive alert triggers when price drops.
              </p>
            )}

            {/* Active Alerts List */}
            {alerts.length > 0 && (
              <div className="mt-4 pt-3 border-t border-neutral-200">
                <span className="text-[11px] font-semibold text-neutral-700 block mb-1.5">
                  Currently Active Trackers:
                </span>
                <div className="space-y-1.5">
                  {alerts.map((al) => (
                    <div
                      key={al.id}
                      className="bg-white p-2 rounded-lg border border-neutral-200 text-xs flex items-center justify-between"
                    >
                      <div className="truncate mr-2">
                        <span className="font-medium text-neutral-900">{al.productTitle}</span>
                        <span className="text-neutral-500 ml-2">
                          (Current: ${al.currentPrice} → Target: ${al.targetPrice})
                        </span>
                      </div>
                      <span className="bg-emerald-50 text-emerald-700 font-semibold text-[10px] px-2 py-0.5 rounded shrink-0">
                        Scanning 24/7
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

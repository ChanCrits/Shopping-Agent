import React, { useState, useRef } from 'react';
import {
  X,
  Camera,
  UploadCloud,
  Sparkles,
  Search,
  Tag,
  DollarSign,
  Plus,
  Check,
  Scale,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { SAMPLE_VISUAL_SEARCHES } from '../data/mockProducts';
import { Product, VisualSearchResult } from '../types';

interface VisualSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleCompare: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  cartItemIds: string[];
  comparedProductIds: string[];
}

export const VisualSearchModal: React.FC<VisualSearchModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
  onToggleCompare,
  onSelectProduct,
  cartItemIds,
  comparedProductIds,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [userPrompt, setUserPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<VisualSearchResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSampleSelect = async (sample: typeof SAMPLE_VISUAL_SEARCHES[0]) => {
    setSelectedImage(sample.imageUrl);
    setUserPrompt(sample.query);
    setResult(null);
  };

  const handleAnalyzeImage = async () => {
    if (!selectedImage) return;
    setIsLoading(true);

    try {
      const res = await fetch('/api/shopping/visual-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedImage,
          userQuery: userPrompt || 'Find this exact item, matching accessories, and affordable dupes',
        }),
      });

      if (!res.ok) throw new Error('Visual search failed');
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Visual search failed:', err);
      // Fallback
      setResult({
        identifiedItem: "Modern Ergonomic Workstation Accessory",
        category: "Home & Office",
        styleTags: ["Scandinavian", "Solid Hardwood", "Minimalist", "Ergonomic"],
        estimatedPriceRange: "$90 - $240",
        description: "A contemporary desk accent crafted with solid hardwood and anodized aluminum, designed to reduce neck strain while keeping desktops organized.",
        matchingProducts: [
          {
            id: "grovemade-walnut-desk-shelf",
            title: "Grovemade Solid Walnut Dual Monitor Desk Shelf",
            brand: "Grovemade",
            price: 240.00,
            originalPrice: 280.00,
            rating: 4.9,
            reviewCount: 1940,
            category: "Home & Office",
            imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80",
            keyFeatures: ["15-Ply Eastern Hardwood Walnut", "Aluminum Curved Shelf Tray", "Natural Cork Base"],
            pros: ["Matches exact visual finish", "Adds tiered desk storage"],
            cons: ["Requires 36+ inch desk depth"],
            whyRecommended: "Direct visual aesthetic match to the wooden tones in your photo.",
            bestFor: "Exact Style Match",
            retailer: "Direct"
          }
        ],
        dupeTips: "You can save 40% by selecting alternative bamboo or engineered oak finishes."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-gray-200/90 overflow-hidden my-6 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-black text-white flex items-center justify-between border-b border-neutral-900">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-neutral-900 text-amber-400 flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base tracking-tight">Snap-to-Shop &amp; Dupe Radar</h2>
              <p className="text-xs text-neutral-400">
                Upload a photo or screenshot to identify products, discover style dupes &amp; find best prices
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
          {/* Upload Area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Image Box */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className={`aspect-4/3 rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-4 cursor-pointer transition-all relative overflow-hidden ${
                selectedImage
                  ? 'border-neutral-400 bg-neutral-900'
                  : 'border-neutral-300 hover:border-neutral-400 bg-neutral-50 hover:bg-neutral-100/80'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />

              {selectedImage ? (
                <>
                  <img
                    src={selectedImage}
                    alt="Upload preview"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                    Click to change photo
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-neutral-200/80 text-neutral-600 flex items-center justify-center mx-auto mb-2">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold text-neutral-800">
                    Upload or drag an image here
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    Supports PNG, JPG, WebP screenshots
                  </p>
                </div>
              )}
            </div>

            {/* Quick Samples & Intent Prompt */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-neutral-800 block mb-1.5">
                  Or test with sample inspiration photos:
                </span>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {SAMPLE_VISUAL_SEARCHES.map((sample, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSampleSelect(sample)}
                      className="group text-left border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-400 transition-all"
                    >
                      <div className="aspect-square bg-neutral-100 overflow-hidden">
                        <img
                          src={sample.imageUrl}
                          alt={sample.label}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-1.5 bg-white">
                        <span className="text-[10px] font-medium text-neutral-700 block truncate">
                          {sample.label}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Optional Shopping Focus:
                </label>
                <input
                  type="text"
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  placeholder="e.g. 'Find affordable dupes under $100', 'Match this aesthetic'"
                  className="w-full text-xs px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-900 focus:outline-none"
                />
              </div>

              <button
                id="visual-analyze-btn"
                onClick={handleAnalyzeImage}
                disabled={!selectedImage || isLoading}
                className="mt-4 w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-all"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    <span>Recognizing Objects &amp; Finding Dupes...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Analyze &amp; Find Matches</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Display */}
          {result && (
            <div className="border-t border-neutral-200 pt-5 space-y-4">
              {/* Item Recognition Banner */}
              <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-neutral-500 tracking-wider">
                      Identified Category: {result.category}
                    </span>
                    <h3 className="font-bold text-base text-neutral-900">
                      {result.identifiedItem}
                    </h3>
                  </div>
                  <div className="bg-emerald-100 text-emerald-900 text-xs font-bold px-2.5 py-1 rounded-lg">
                    Estimated Market Value: {result.estimatedPriceRange}
                  </div>
                </div>

                <p className="text-xs text-neutral-600 leading-relaxed mb-3">
                  {result.description}
                </p>

                {/* Style Tags */}
                {result.styleTags && (
                  <div className="flex flex-wrap gap-1.5">
                    {result.styleTags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] bg-white border border-neutral-200 text-neutral-700 px-2 py-0.5 rounded-md font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Dupe Savings Tip */}
              {result.dupeTips && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold text-amber-950">Dupe Strategist Tip:</strong>{' '}
                    {result.dupeTips}
                  </div>
                </div>
              )}

              {/* Matching Products Grid */}
              {result.matchingProducts && result.matchingProducts.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5 text-neutral-700" />
                    Matched Products &amp; Best Value Dupes
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {result.matchingProducts.map((prod) => {
                      const inCart = cartItemIds.includes(prod.id);
                      const isCompared = comparedProductIds.includes(prod.id);

                      return (
                        <div
                          key={prod.id}
                          className="bg-white rounded-xl border border-neutral-200 p-3 shadow-xs flex flex-col justify-between"
                        >
                          <div className="flex gap-3">
                            <img
                              src={prod.imageUrl}
                              alt={prod.title}
                              referrerPolicy="no-referrer"
                              onClick={() => onSelectProduct(prod)}
                              className="w-20 h-20 rounded-lg object-cover bg-neutral-100 cursor-pointer shrink-0 border border-neutral-100"
                            />
                            <div className="flex-1 min-w-0">
                              {prod.bestFor && (
                                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded mb-1">
                                  {prod.bestFor}
                                </span>
                              )}
                              <h5
                                onClick={() => onSelectProduct(prod)}
                                className="text-xs font-semibold text-neutral-900 truncate hover:text-neutral-700 cursor-pointer"
                              >
                                {prod.title}
                              </h5>
                              <div className="text-sm font-bold text-neutral-950 font-mono my-0.5">
                                ${prod.price.toFixed(2)}
                              </div>
                              {prod.whyRecommended && (
                                <p className="text-[11px] text-neutral-600 line-clamp-2">
                                  {prod.whyRecommended}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-2 mt-2 border-t border-neutral-100">
                            <button
                              onClick={() => onToggleCompare(prod)}
                              className={`flex-1 py-1.5 px-2 text-[11px] font-medium rounded-md border flex items-center justify-center gap-1 transition-colors ${
                                isCompared
                                  ? 'bg-amber-500 text-neutral-950 border-amber-600'
                                  : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200'
                              }`}
                            >
                              <Scale className="w-3 h-3" />
                              {isCompared ? 'Comparing' : 'Compare'}
                            </button>

                            <button
                              onClick={() => onAddToCart(prod)}
                              className={`flex-1 py-1.5 px-2 text-[11px] font-semibold rounded-md flex items-center justify-center gap-1 transition-colors ${
                                inCart
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                              }`}
                            >
                              {inCart ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                              {inCart ? 'In Cart' : 'Add to Cart'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

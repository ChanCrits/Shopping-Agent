export interface Product {
  id: string;
  title: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: 'Electronics' | 'Home & Office' | 'Fashion' | 'Fitness' | 'Kitchen' | 'Audio' | 'Accessories';
  imageUrl: string;
  keyFeatures: string[];
  pros?: string[];
  cons?: string[];
  whyRecommended?: string;
  bestFor?: string;
  retailer?: string;
  inStock?: boolean;
  tags?: string[];
  discountPct?: number;
  specs?: Record<string, string>;
  priceHistory?: { date: string; price: number }[];
  affiliateUrl?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  recommendedProducts?: Product[];
  followUpSuggestions?: string[];
  dealInsight?: string;
  imageAttachment?: string; // base64 or URL
  isStreaming?: boolean;
}

export interface ComparisonCriterion {
  name: string;
  scores: Record<string, number>;
  winnerId?: string;
  notes?: string;
}

export interface ComparisonResult {
  verdict: string;
  winnerId: string;
  winnerTitle: string;
  winnerReason: string;
  categories: ComparisonCriterion[];
  summaryComparison: string;
}

export interface VisualSearchResult {
  identifiedItem: string;
  category: string;
  styleTags: string[];
  estimatedPriceRange: string;
  description: string;
  matchingProducts: Product[];
  dupeTips?: string;
}

export interface SavingsTip {
  type: 'SWAP_ALTERNATIVE' | 'BUNDLE_OPPORTUNITY' | 'COUPON_OPPORTUNITY' | 'SHIPPING_THRESHOLD' | 'PRICE_DROP_RADAR';
  title: string;
  description: string;
  potentialSavings: number;
}

export interface CartOptimization {
  analysis: string;
  savingsTips: SavingsTip[];
  totalSavingsPotential: number;
  confidenceScore: number;
  suggestedAddons?: {
    id: string;
    title: string;
    price: number;
    whyAdd: string;
  }[];
}

export interface PriceAlert {
  id: string;
  productId: string;
  productTitle: string;
  currentPrice: number;
  targetPrice: number;
  email?: string;
  active: boolean;
  createdAt: string;
}

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  searchQuery: string;
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'rating' | 'discount';
  retailer: string;
  inStockOnly: boolean;
}

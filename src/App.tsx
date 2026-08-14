import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { ProductGrid } from './components/ProductGrid';
import { AgentChat } from './components/AgentChat';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import { VisualSearchModal } from './components/VisualSearchModal';
import { CartDrawer } from './components/CartDrawer';
import { DealsRadarModal } from './components/DealsRadarModal';
import { GiftAdvisorModal } from './components/GiftAdvisorModal';
import { WishlistModal } from './components/WishlistModal';
import { INITIAL_PRODUCTS } from './data/mockProducts';
import { Product, CartItem, Message } from './types';
import { Sparkles, Bot, ShoppingCart, MessageSquare, Tag, Heart, Scale } from 'lucide-react';

export default function App() {
  // Global Catalog state (seed items + dynamically discovered AI items)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  // Cart & Wishlist state
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('shopgenius_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('shopgenius_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Comparison drawer state
  const [comparedProducts, setComparedProducts] = useState<Product[]>([]);

  // Modals & Navigation state
  const [activeView, setActiveView] = useState<'explore' | 'chat'>('explore');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isVisualSearchOpen, setIsVisualSearchOpen] = useState(false);
  const [isDealsOpen, setIsDealsOpen] = useState(false);
  const [isGiftAdvisorOpen, setIsGiftAdvisorOpen] = useState(false);

  // Search & Budget state
  const [searchQuery, setSearchQuery] = useState('');
  const [userBudget, setUserBudget] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem('shopgenius_budget');
      return saved ? Number(saved) : 600;
    } catch {
      return 600;
    }
  });

  // Chat conversation state
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: `👋 **Welcome to ShopGenius!** I am your AI Shopping Agent & Deal Strategist.\n\nI can help you:\n- 🔍 **Discover & Curate**: Find the highest-rated products tailored to your exact budget, aesthetic, and use case.\n- ⚖️ **Side-by-Side Compare**: Evaluate specs, acoustic performance, battery longevity, and trade-offs.\n- 📸 **Visual Dupe Search**: Upload any photo to find affordable alternatives and matching accessories.\n- 🛒 **Basket Optimization**: Unlock bundle savings, ensure free shipping, and protect your budget.\n\nHow can I help you shop today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      followUpSuggestions: [
        'Find me noise-canceling headphones under $350',
        'Compare Sony WH-1000XM5 vs Bose QC Ultra',
        'Minimalist desk setup gear under $400',
        'Best gifts for coffee lovers',
      ],
      dealInsight: 'Current tech flash sales are live. Use code GENIUS15 for an extra 15% discount at checkout!',
    },
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('shopgenius_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  // Persist wishlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('shopgenius_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  // Persist budget
  useEffect(() => {
    try {
      if (userBudget) {
        localStorage.setItem('shopgenius_budget', userBudget.toString());
      } else {
        localStorage.removeItem('shopgenius_budget');
      }
    } catch {}
  }, [userBudget]);

  // Calculations
  const cartItemIds = useMemo(() => cart.map((i) => i.product.id), [cart]);
  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) {
      map[item.product.id] = item.quantity;
    }
    return map;
  }, [cart]);
  const cartCount = useMemo(() => cart.reduce((acc, i) => acc + i.quantity, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((acc, i) => acc + i.product.price * i.quantity, 0),
    [cart]
  );
  const wishlistIds = useMemo(() => wishlist.map((p) => p.id), [wishlist]);
  const comparedProductIds = useMemo(() => comparedProducts.map((p) => p.id), [comparedProducts]);

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Comparison operations
  const handleToggleCompare = (product: Product) => {
    setComparedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) {
        // limit to 4
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
    setIsComparisonOpen(true);
  };

  const handleRemoveFromCompare = (productId: string) => {
    setComparedProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  // Agent Chat message dispatcher
  const handleSendMessage = async (text: string, imageAttachment?: string) => {
    if (!text.trim() && !imageAttachment) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      imageAttachment,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/shopping/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          userPreferences: { budget: userBudget },
          cart: cart.map((c) => ({
            id: c.product.id,
            title: c.product.title,
            price: c.product.price,
            quantity: c.quantity,
          })),
          currentView: activeView,
        }),
      });

      if (!res.ok) throw new Error('Failed to get agent response');
      const data = await res.json();

      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Here are my top curated recommendations based on your criteria:',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedProducts: data.recommendedProducts || [],
        followUpSuggestions: data.followUpSuggestions || [
          'Compare these directly',
          'Show more affordable alternatives',
          'Any active coupon codes?',
        ],
        dealInsight: data.dealInsight,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // If recommended products were returned, merge them into the global catalog if not already present
      if (data.recommendedProducts && data.recommendedProducts.length > 0) {
        setProducts((prev) => {
          const newProds = data.recommendedProducts.filter(
            (np: Product) => !prev.some((p) => p.id === np.id)
          );
          return [...prev, ...newProds];
        });
      }
    } catch (err) {
      console.error('Chat error:', err);
      // Fallback response
      const fallbackMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: `I analyzed your request: "${text}". Based on verified buyer satisfaction, build quality, and price-to-performance ratio, here are the standout options in our catalog:`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedProducts: products.slice(0, 2),
        followUpSuggestions: [
          'Compare these two top choices',
          'Look for lower-budget alternatives',
          'Check active discounts',
        ],
        dealInsight: 'You can combine these with our GENIUS15 discount code at checkout.',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Quick prompt trigger (from search bar or buttons)
  const handleSelectPrompt = (prompt: string) => {
    setActiveView('chat');
    handleSendMessage(prompt);
  };

  // Ask agent specifically about a product
  const handleAskAgentAboutProduct = (product: Product) => {
    setActiveView('chat');
    handleSendMessage(
      `Give me a detailed shopper evaluation of the ${product.title} by ${product.brand} (priced at $${product.price.toFixed(
        2
      )}). What are its main competitors, pros and cons, and is it worth buying right now?`
    );
  };

  return (
    <div className="min-h-screen bg-neutral-100/60 text-neutral-900 flex flex-col font-sans selection:bg-amber-200 selection:text-neutral-900">
      {/* Top Navigation */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlist.length}
        comparedProducts={comparedProducts}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenComparison={() => setIsComparisonOpen(true)}
        onOpenVisualSearch={() => setIsVisualSearchOpen(true)}
        onOpenDeals={() => setIsDealsOpen(true)}
        onOpenGiftAdvisor={() => setIsGiftAdvisorOpen(true)}
        userBudget={userBudget}
        onSetBudget={setUserBudget}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {activeView === 'explore' ? (
          <ProductGrid
            products={products}
            onAddToCart={handleAddToCart}
            cartItemIds={cartItemIds}
            cartQuantities={cartQuantities}
            onToggleCompare={handleToggleCompare}
            comparedProductIds={comparedProductIds}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onSelectProduct={setSelectedProduct}
            onAskAgentAboutProduct={handleAskAgentAboutProduct}
            onSelectPrompt={handleSelectPrompt}
            onOpenVisualSearch={() => setIsVisualSearchOpen(true)}
            onOpenDeals={() => setIsDealsOpen(true)}
            onOpenGiftAdvisor={() => setIsGiftAdvisorOpen(true)}
            searchQuery={searchQuery}
          />
        ) : (
          <AgentChat
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isChatLoading}
            onAddToCart={handleAddToCart}
            onToggleCompare={handleToggleCompare}
            comparedProductIds={comparedProductIds}
            cartItemIds={cartItemIds}
            onSelectProduct={setSelectedProduct}
            onClearChat={() => {
              setMessages([
                {
                  id: 'welcome-new',
                  role: 'assistant',
                  content: 'Chat cleared! What new product or comparison would you like to explore?',
                  timestamp: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                  followUpSuggestions: [
                    'Show trending tech under $200',
                    'Find gifts for runners',
                    'Best mechanical keyboards',
                  ],
                },
              ]);
            }}
            userBudget={userBudget}
            cart={cart}
          />
        )}
      </main>

      {/* Floating Bottom Navigation Bar for Mobile */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-neutral-900 text-white px-4 py-2 rounded-full shadow-2xl flex items-center gap-3 border border-neutral-800 backdrop-blur-md">
        <button
          onClick={() => setActiveView('explore')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            activeView === 'explore' ? 'bg-white text-neutral-950' : 'text-neutral-400'
          }`}
        >
          Catalog
        </button>

        <button
          onClick={() => setActiveView('chat')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            activeView === 'chat' ? 'bg-amber-400 text-neutral-950' : 'text-neutral-400'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Agent</span>
        </button>

        <span className="w-px h-4 bg-neutral-700"></span>

        <button
          onClick={() => setIsCartOpen(true)}
          className="flex items-center gap-1 text-xs font-semibold text-white px-2 py-1 relative"
        >
          <ShoppingCart className="w-4 h-4 text-amber-400" />
          <span>${cartTotal.toFixed(0)}</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-amber-400 text-neutral-950 font-bold text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Modals & Slide-over Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        isInCart={selectedProduct ? cartItemIds.includes(selectedProduct.id) : false}
        cartQuantity={selectedProduct ? cartQuantities[selectedProduct.id] : 0}
        onToggleCompare={handleToggleCompare}
        isCompared={selectedProduct ? comparedProductIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onAskAgentAboutProduct={handleAskAgentAboutProduct}
      />

      <ComparisonDrawer
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        products={comparedProducts}
        onRemoveProduct={handleRemoveFromCompare}
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
        cartItemIds={cartItemIds}
      />

      <VisualSearchModal
        isOpen={isVisualSearchOpen}
        onClose={() => setIsVisualSearchOpen(false)}
        onAddToCart={handleAddToCart}
        onToggleCompare={handleToggleCompare}
        onSelectProduct={setSelectedProduct}
        cartItemIds={cartItemIds}
        comparedProductIds={comparedProductIds}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onAddToCart={handleAddToCart}
        userBudget={userBudget}
        onSelectProduct={setSelectedProduct}
      />

      <DealsRadarModal
        isOpen={isDealsOpen}
        onClose={() => setIsDealsOpen(false)}
        products={products}
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
        cartItemIds={cartItemIds}
      />

      <GiftAdvisorModal
        isOpen={isGiftAdvisorOpen}
        onClose={() => setIsGiftAdvisorOpen(false)}
        onSelectGiftPrompt={handleSelectPrompt}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={(id) => setWishlist((prev) => prev.filter((p) => p.id !== id))}
        onAddToCart={handleAddToCart}
        cartItemIds={cartItemIds}
        onSelectProduct={setSelectedProduct}
        onAskAgentAboutProduct={handleAskAgentAboutProduct}
      />
    </div>
  );
}

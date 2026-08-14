import React, { useState, useRef, useEffect } from 'react';
import Markdown from 'react-markdown';
import {
  Sparkles,
  Send,
  Image as ImageIcon,
  Paperclip,
  Trash2,
  Bot,
  User,
  ShoppingBag,
  ArrowRight,
  TrendingDown,
  Scale,
  Plus,
  Check,
  Zap,
  Info,
  DollarSign
} from 'lucide-react';
import { Message, Product, CartItem } from '../types';
import { POPULAR_PROMPTS } from '../data/mockProducts';

interface AgentChatProps {
  messages: Message[];
  onSendMessage: (text: string, imageAttachment?: string) => Promise<void>;
  isLoading: boolean;
  onAddToCart: (product: Product) => void;
  onToggleCompare: (product: Product) => void;
  comparedProductIds: string[];
  cartItemIds: string[];
  onSelectProduct: (product: Product) => void;
  onClearChat: () => void;
  userBudget: number | null;
  cart: CartItem[];
}

export const AgentChat: React.FC<AgentChatProps> = ({
  messages,
  onSendMessage,
  isLoading,
  onAddToCart,
  onToggleCompare,
  comparedProductIds,
  cartItemIds,
  onSelectProduct,
  onClearChat,
  userBudget,
  cart,
}) => {
  const [inputText, setInputText] = useState('');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if ((!inputText.trim() && !attachedImage) || isLoading) return;

    const text = inputText.trim();
    const img = attachedImage || undefined;
    setInputText('');
    setAttachedImage(null);

    await onSendMessage(text, img);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setAttachedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-125px)] max-w-5xl mx-auto bg-white rounded-3xl border border-gray-200/90 shadow-sm overflow-hidden my-4">
      {/* Chat Header */}
      <div className="px-6 py-4 bg-black text-white flex items-center justify-between border-b border-neutral-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-base tracking-tight">ShopGenius Copilot</h2>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Gemini 3.7 Online
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              Autonomous discovery, specification cross-comparison, budget shield &amp; deal tracking
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {userBudget && (
            <div className="hidden sm:flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full text-xs text-neutral-300">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono">Budget: ${userBudget}</span>
            </div>
          )}
          <button
            id="clear-chat-btn"
            onClick={onClearChat}
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-xl transition-colors"
            title="Reset conversation"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages List Container */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-gray-50/60">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-4xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-1 shadow-xs ${
                  isUser
                    ? 'bg-black text-white'
                    : 'bg-amber-400 text-black font-bold'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Content Bubble */}
              <div className={`flex flex-col gap-2 max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
                <div
                  className={`rounded-2xl px-4 py-3 text-sm shadow-2xs ${
                    isUser
                      ? 'bg-black text-white rounded-tr-xs'
                      : 'bg-white text-gray-900 border border-gray-200/90 rounded-tl-xs'
                  }`}
                >
                  {/* Attached Image Preview */}
                  {msg.imageAttachment && (
                    <div className="mb-3 rounded-lg overflow-hidden border border-neutral-300 max-w-xs">
                      <img
                        src={msg.imageAttachment}
                        alt="Attached product upload"
                        className="w-full h-auto object-cover max-h-56"
                      />
                    </div>
                  )}

                  {/* Markdown Content */}
                  <div className="prose prose-neutral prose-sm max-w-none text-inherit leading-relaxed">
                    <Markdown>{msg.content}</Markdown>
                  </div>

                  {/* Deal Insight Banner inside message */}
                  {msg.dealInsight && (
                    <div className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200/70 text-amber-900 text-xs flex items-start gap-2">
                      <Zap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-amber-950">Shopper Strategy Tip:</span>{' '}
                        {msg.dealInsight}
                      </div>
                    </div>
                  )}
                </div>

                {/* Structured Recommended Products Carousel / Grid */}
                {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                  <div className="w-full mt-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-neutral-700 flex items-center gap-1.5">
                        <ShoppingBag className="w-3.5 h-3.5 text-neutral-900" />
                        Recommended by ShopGenius ({msg.recommendedProducts.length})
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {msg.recommendedProducts.map((prod) => {
                        const inCart = cartItemIds.includes(prod.id);
                        const isCompared = comparedProductIds.includes(prod.id);

                        return (
                          <div
                            key={prod.id}
                            className="bg-white rounded-xl border border-neutral-200 p-3 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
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
                                  <span className="inline-block text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded mb-1">
                                    {prod.bestFor}
                                  </span>
                                )}
                                <h4
                                  onClick={() => onSelectProduct(prod)}
                                  className="text-xs font-semibold text-neutral-900 truncate hover:text-neutral-700 cursor-pointer"
                                >
                                  {prod.title}
                                </h4>
                                <div className="flex items-baseline gap-1.5 my-1">
                                  <span className="text-sm font-bold text-neutral-900 font-mono">
                                    ${prod.price.toFixed(2)}
                                  </span>
                                  {prod.originalPrice && prod.originalPrice > prod.price && (
                                    <span className="text-[10px] text-neutral-400 line-through">
                                      ${prod.originalPrice.toFixed(2)}
                                    </span>
                                  )}
                                  {prod.retailer && (
                                    <span className="text-[10px] text-neutral-500 ml-auto">
                                      via {prod.retailer}
                                    </span>
                                  )}
                                </div>
                                {prod.whyRecommended && (
                                  <p className="text-[11px] text-neutral-600 line-clamp-2 leading-tight">
                                    {prod.whyRecommended}
                                  </p>
                                )}
                              </div>
                            </div>

                            {/* Actions Footer */}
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
                                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                    : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                                }`}
                              >
                                {inCart ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                                {inCart ? 'Added' : 'Add to Cart'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Follow-up Suggestion Chips */}
                {msg.followUpSuggestions && msg.followUpSuggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {msg.followUpSuggestions.map((suggestion, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => onSendMessage(suggestion)}
                        disabled={isLoading}
                        className="text-xs bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 px-3 py-1.5 rounded-full border border-neutral-200 hover:border-neutral-300 transition-all flex items-center gap-1 shadow-2xs"
                      >
                        <span>{suggestion}</span>
                        <ArrowRight className="w-3 h-3 text-neutral-400" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex gap-3 items-start max-w-md">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-neutral-950 font-bold flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-neutral-200 rounded-2xl rounded-tl-xs px-4 py-3 shadow-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.4s]"></span>
                <span className="text-xs text-neutral-500 font-medium ml-1">
                  ShopGenius is analyzing specs, comparing prices &amp; evaluating ratings...
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts if conversation is short */}
      {messages.length <= 2 && !isLoading && (
        <div className="px-6 py-2 bg-neutral-100/70 border-t border-neutral-200">
          <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-1.5 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Try asking ShopGenius:
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {POPULAR_PROMPTS.slice(0, 3).map((prompt, pIdx) => (
              <button
                key={pIdx}
                onClick={() => onSendMessage(prompt)}
                className="whitespace-nowrap text-xs bg-white text-neutral-700 hover:text-neutral-900 hover:border-neutral-400 px-3 py-1 rounded-full border border-neutral-200 shadow-2xs transition-colors shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Attached Image Preview in Input Bar */}
      {attachedImage && (
        <div className="px-6 py-2 bg-neutral-100 border-t border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={attachedImage}
              alt="Preview"
              className="w-10 h-10 object-cover rounded-md border border-neutral-300"
            />
            <span className="text-xs text-neutral-700 font-medium">
              Image attached for visual shopping &amp; dupe detection
            </span>
          </div>
          <button
            onClick={() => setAttachedImage(null)}
            className="text-xs text-rose-600 hover:text-rose-800 font-medium"
          >
            Remove
          </button>
        </div>
      )}

      {/* Chat Input Bar */}
      <form
        onSubmit={handleSend}
        className="p-4 bg-white border-t border-neutral-200 flex items-center gap-2"
      >
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />

        <button
          type="button"
          id="chat-attach-image-btn"
          onClick={() => fileInputRef.current?.click()}
          className="p-2.5 text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 rounded-xl transition-colors shrink-0"
          title="Upload product photo or screenshot"
        >
          <ImageIcon className="w-5 h-5" />
        </button>

        <div className="relative flex-1">
          <input
            id="chat-user-input"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask anything: 'Find me a 4K monitor under $300', 'Compare my cart items', etc."
            className="w-full px-4 py-2.5 bg-neutral-100 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white transition-all text-neutral-900 placeholder:text-neutral-500"
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          id="chat-submit-btn"
          disabled={(!inputText.trim() && !attachedImage) || isLoading}
          className="p-2.5 bg-neutral-900 hover:bg-neutral-800 disabled:opacity-40 disabled:hover:bg-neutral-900 text-white rounded-xl transition-all shadow-xs shrink-0 flex items-center justify-center"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

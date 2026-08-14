import React, { useState } from 'react';
import {
  X,
  Gift,
  Sparkles,
  User,
  Heart,
  DollarSign,
  ArrowRight,
  CheckCircle,
  Package,
  Plus,
  Check
} from 'lucide-react';
import { Product } from '../types';

interface GiftAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectGiftPrompt: (prompt: string) => void;
}

export const GiftAdvisorModal: React.FC<GiftAdvisorModalProps> = ({
  isOpen,
  onClose,
  onSelectGiftPrompt,
}) => {
  const [recipient, setRecipient] = useState('Tech & Workstation Enthusiast');
  const [occasion, setOccasion] = useState('Birthday / Milestone');
  const [budget, setBudget] = useState('$100 - $250');
  const [vibe, setVibe] = useState('Minimalist & Premium');

  if (!isOpen) return null;

  const recipients = [
    'Tech & Workstation Enthusiast',
    'Specialty Coffee Lover',
    'Marathoner & Fitness Athlete',
    'WFH Remote Professional',
    'Minimalist Home Decor Lover',
    'Frequent Flyer & Commuter',
  ];

  const occasions = [
    'Birthday / Milestone',
    'Holiday / Christmas',
    'Housewarming & New Apartment',
    'Graduation / Career Step',
    'Thank You & Appreciation',
  ];

  const budgets = ['Under $50', '$50 - $150', '$150 - $300', '$300 - $600', 'Luxury Unlimited'];

  const vibes = [
    'Minimalist & Premium',
    'High-Utility & Practical',
    'Cutting-Edge Tech',
    'Cozy & Wellness',
    'Artisan Craft',
  ];

  const handleGenerate = () => {
    const prompt = `Find and bundle the best gifts for a "${recipient}" for "${occasion}" with a budget of "${budget}". The desired aesthetic and vibe is "${vibe}". Provide 3 curated gift recommendations with reasons why they will love them.`;
    onSelectGiftPrompt(prompt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-gray-200/90 overflow-hidden my-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-black text-white flex items-center justify-between border-b border-neutral-900">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-neutral-900 text-purple-400 flex items-center justify-center">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base tracking-tight">AI Gift Concierge</h2>
              <p className="text-xs text-neutral-400">
                Answer 4 quick cues to generate a tailored, thoughtful gift bundle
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

        {/* Form Body */}
        <div className="p-6 space-y-5">
          {/* Step 1: Recipient */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
              1. Who are you shopping for?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {recipients.map((rec) => (
                <button
                  key={rec}
                  type="button"
                  onClick={() => setRecipient(rec)}
                  className={`p-2.5 rounded-xl border text-xs font-medium text-left transition-all ${
                    recipient === rec
                      ? 'bg-neutral-900 text-white border-neutral-900 shadow-xs'
                      : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200'
                  }`}
                >
                  {rec}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Occasion */}
          <div>
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
              2. What is the occasion?
            </label>
            <div className="flex flex-wrap gap-1.5">
              {occasions.map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setOccasion(occ)}
                  className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${
                    occasion === occ
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Budget & Vibe */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                3. Budget Range
              </label>
              <div className="space-y-1.5">
                {budgets.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`w-full py-1.5 px-3 rounded-lg border text-xs font-medium text-left transition-all ${
                      budget === b
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                4. Preferred Vibe
              </label>
              <div className="space-y-1.5">
                {vibes.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVibe(v)}
                    className={`w-full py-1.5 px-3 rounded-lg border text-xs font-medium text-left transition-all ${
                      vibe === v
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Trigger */}
          <div className="pt-3 border-t border-neutral-200">
            <button
              id="generate-gift-bundle-btn"
              onClick={handleGenerate}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <Sparkles className="w-4 h-4 text-purple-200" />
              <span>Ask ShopGenius to Curate Gift Bundle</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
